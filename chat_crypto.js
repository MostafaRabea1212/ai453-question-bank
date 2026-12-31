/* ============================================================================
   MNU·AI End-to-End Encryption (E2EE v2) Module — Zero External Dependencies
   Pure Web Crypto API:
   - ECDH P-384 (192-bit security, ephemeral per recipient per message)
   - ECDSA P-384 + SHA-384 digital signatures on every message & image hash
   - HKDF-SHA-512 key derivation with recipient + ephemeral key binding
   - AES-256-GCM with Strict Additional Authenticated Data (AAD) binding
     thread_token_hash + sender_role + payload type (prevents transplant/spoofing)
   - PBKDF2-SHA-512 (600,000 iterations) + AES-256-GCM AAD Admin Vault
   - IndexedDB Non-Extractable Device Key Vault for students (zero keys in localStorage)
   - Passphrase-encrypted portable Recovery Backup (PBKDF2-SHA-512 300k + AES-256-GCM)
   ============================================================================ */
(function () {
  'use strict';

  const subtle = window.crypto && window.crypto.subtle;
  const HKDF_INFO_V1 = new TextEncoder().encode('mnu-e2ee-wrap-v1');
  const DEFAULT_KDF_ITERS = 600000;
  const BACKUP_KDF_ITERS = 300000;
  const MAX_IMAGE_EDGE = 1280;
  const MAX_IMAGE_BYTES = 1887436;
  const HARD_MAX_CIPHER_BYTES = 2500000;
  const IDB_NAME = 'mnu_e2ee_vault_db';
  const IDB_STORE = 'vault';
  const LEGACY_ID_KEY = 'mnu_chat_identity_v1';
  const LEGACY_THREADS_KEY = 'mnu_chat_threads_v1';

  function ensureCrypto() {
    if (!subtle || !window.crypto.getRandomValues) {
      throw new Error('WEBCRYPTO_UNAVAILABLE');
    }
  }

  function utf8(str) {
    return new TextEncoder().encode(String(str || ''));
  }

  function bytesToB64(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < arr.length; i += chunk) {
      bin += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function b64ToBytes(b64) {
    const bin = atob(String(b64 || ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToHex(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let hex = '';
    for (let i = 0; i < arr.length; i++) {
      hex += arr[i].toString(16).padStart(2, '0');
    }
    return hex;
  }

  function randomBytes(len) {
    const out = new Uint8Array(len);
    window.crypto.getRandomValues(out);
    return out;
  }

  async function sha256Hex(text) {
    ensureCrypto();
    const digest = await subtle.digest('SHA-256', utf8(text));
    return bytesToHex(new Uint8Array(digest));
  }

  async function sha384B64(bytes) {
    ensureCrypto();
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const digest = await subtle.digest('SHA-384', arr);
    return bytesToB64(new Uint8Array(digest));
  }

  function generateThreadSecret() {
    ensureCrypto();
    return bytesToHex(randomBytes(32));
  }

  function curveBits(crv) {
    return crv === 'P-384' ? 384 : 256;
  }

  // Generate Dual P-384 Identity Bundle (ECDH encryption + ECDSA signing)
  async function generateIdentityBundle() {
    ensureCrypto();
    const encKp = await subtle.generateKey(
      { name: 'ECDH', namedCurve: 'P-384' },
      true,
      ['deriveBits']
    );
    const signKp = await subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-384' },
      true,
      ['sign', 'verify']
    );
    const ep = await subtle.exportKey('jwk', encKp.publicKey);
    const es = await subtle.exportKey('jwk', encKp.privateKey);
    const sp = await subtle.exportKey('jwk', signKp.publicKey);
    const ss = await subtle.exportKey('jwk', signKp.privateKey);
    return {
      v: 2,
      publicKeyJwk: { kty: 'EC', crv: 'P-384', x: ep.x, y: ep.y },
      privateKeyJwk: { kty: 'EC', crv: 'P-384', x: es.x, y: es.y, d: es.d },
      signPublicKeyJwk: { kty: 'EC', crv: 'P-384', x: sp.x, y: sp.y },
      signPrivateKeyJwk: { kty: 'EC', crv: 'P-384', x: ss.x, y: ss.y, d: ss.d }
    };
  }

  async function importEcdhPublicKey(pubJwk) {
    const crv = pubJwk.crv === 'P-384' ? 'P-384' : 'P-256';
    return subtle.importKey(
      'jwk',
      { kty: 'EC', crv, x: pubJwk.x, y: pubJwk.y },
      { name: 'ECDH', namedCurve: crv },
      true,
      []
    );
  }

  async function importEcdhPrivateKey(privOrKey) {
    if (privOrKey instanceof CryptoKey) return privOrKey;
    const crv = privOrKey.crv === 'P-384' ? 'P-384' : 'P-256';
    return subtle.importKey(
      'jwk',
      { kty: 'EC', crv, x: privOrKey.x, y: privOrKey.y, d: privOrKey.d },
      { name: 'ECDH', namedCurve: crv },
      false,
      ['deriveBits']
    );
  }

  async function importEcdsaPublicKey(pubJwk) {
    const crv = pubJwk.crv === 'P-384' ? 'P-384' : 'P-256';
    return subtle.importKey(
      'jwk',
      { kty: 'EC', crv, x: pubJwk.x, y: pubJwk.y },
      { name: 'ECDSA', namedCurve: crv },
      true,
      ['verify']
    );
  }

  async function importEcdsaPrivateKey(privOrKey) {
    if (privOrKey instanceof CryptoKey) return privOrKey;
    const crv = privOrKey.crv === 'P-384' ? 'P-384' : 'P-256';
    return subtle.importKey(
      'jwk',
      { kty: 'EC', crv, x: privOrKey.x, y: privOrKey.y, d: privOrKey.d },
      { name: 'ECDSA', namedCurve: crv },
      false,
      ['sign']
    );
  }

  // Import non-extractable runtime CryptoKeys and immediately wipe raw JWK private scalars!
  async function importRuntimePrivateHandles(bundle) {
    ensureCrypto();
    const encPrivJwk = bundle.privateKeyJwk || bundle;
    const encCrv = encPrivJwk.crv === 'P-384' ? 'P-384' : 'P-256';
    const encKey = await importEcdhPrivateKey(encPrivJwk);
    let signKey = null;
    let signCrv = null;
    if (bundle.signPrivateKeyJwk && bundle.signPrivateKeyJwk.d) {
      signCrv = bundle.signPrivateKeyJwk.crv === 'P-384' ? 'P-384' : 'P-256';
      signKey = await importEcdsaPrivateKey(bundle.signPrivateKeyJwk);
    }
    try { if (encPrivJwk && typeof encPrivJwk === 'object') encPrivJwk.d = ''; } catch (_) {}
    try { if (bundle.signPrivateKeyJwk) bundle.signPrivateKeyJwk.d = ''; } catch (_) {}
    return { v: signKey ? 2 : 1, encKey, encCrv, signKey, signCrv };
  }

  async function computeSafetyFingerprint(encPubJwk, signPubJwk) {
    ensureCrypto();
    if (!encPubJwk || !encPubJwk.x || !encPubJwk.y) return '';
    const canon = JSON.stringify({
      e: [encPubJwk.crv || 'P-256', encPubJwk.x, encPubJwk.y],
      s: signPubJwk && signPubJwk.x ? [signPubJwk.crv || 'P-384', signPubJwk.x, signPubJwk.y] : null
    });
    const hex = (await sha256Hex(canon)).toUpperCase();
    return `${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}`;
  }

  function buildPayloadAad(threadTokenHash, senderRole, kind) {
    return utf8(`mnu-e2ee-v2|${threadTokenHash || ''}|${senderRole || ''}|${kind}`);
  }

  function buildSignatureTranscript(params) {
    return utf8([
      'mnu-sig-v2',
      params.threadTokenHash || '',
      params.senderRole || '',
      params.iv_b64 || '',
      params.ciphertext_b64 || '',
      params.image_iv_b64 || '',
      params.image_sha384_b64 || ''
    ].join('|'));
  }

  async function deriveWrappingAesKeyV2(sharedBits, saltBytes, keyId, epk) {
    const hkdfKey = await subtle.importKey('raw', sharedBits, 'HKDF', false, ['deriveKey']);
    const info = utf8(`mnu-wrap-v2|${keyId}|${epk.x}|${epk.y}`);
    return subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-512', salt: saltBytes, info },
      hkdfKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function deriveWrappingAesKeyV1(sharedBits, saltBytes) {
    const hkdfKey = await subtle.importKey('raw', sharedBits, 'HKDF', false, ['deriveKey']);
    return subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: saltBytes, info: HKDF_INFO_V1 },
      hkdfKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function wrapCekForRecipient(cekBytes, keyId, recipientPubJwk) {
    const crv = recipientPubJwk.crv === 'P-384' ? 'P-384' : 'P-256';
    const ephem = await subtle.generateKey({ name: 'ECDH', namedCurve: crv }, true, ['deriveBits']);
    const recipPub = await importEcdhPublicKey(recipientPubJwk);
    const shared = await subtle.deriveBits({ name: 'ECDH', public: recipPub }, ephem.privateKey, curveBits(crv));
    const epkRaw = await subtle.exportKey('jwk', ephem.publicKey);
    const epk = { kty: 'EC', crv, x: epkRaw.x, y: epkRaw.y };
    const salt = randomBytes(16);
    const wrapKey = await deriveWrappingAesKeyV2(shared, salt, keyId, epk);
    const iv = randomBytes(12);
    const aad = utf8(`mnu-wrap-v2|${keyId}`);
    const ct = await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, wrapKey, cekBytes);
    return {
      v: 2,
      epk,
      salt: bytesToB64(salt),
      iv: bytesToB64(iv),
      ct: bytesToB64(new Uint8Array(ct))
    };
  }

  async function unwrapCekForRecipient(wrappedEntry, keyId, myEncPrivOrHandle) {
    if (!wrappedEntry || !wrappedEntry.epk || !wrappedEntry.salt || !wrappedEntry.iv || !wrappedEntry.ct) {
      throw new Error('KEY_MISSING');
    }
    if (wrappedEntry.epk.kty !== 'EC' || (wrappedEntry.epk.crv !== 'P-384' && wrappedEntry.epk.crv !== 'P-256')) {
      throw new Error('INVALID_EPK');
    }
    const myPriv = await importEcdhPrivateKey(myEncPrivOrHandle.encKey || myEncPrivOrHandle);
    const expectedCrv = (myPriv && myPriv.algorithm && myPriv.algorithm.namedCurve) || wrappedEntry.epk.crv;
    if (wrappedEntry.epk.crv !== expectedCrv) {
      throw new Error('CURVE_MISMATCH');
    }
    const crv = expectedCrv;
    const ephemPub = await importEcdhPublicKey(wrappedEntry.epk);
    const shared = await subtle.deriveBits({ name: 'ECDH', public: ephemPub }, myPriv, curveBits(crv));
    const isV2 = wrappedEntry.v === 2;
    const wrapKey = isV2
      ? await deriveWrappingAesKeyV2(shared, b64ToBytes(wrappedEntry.salt), keyId, wrappedEntry.epk)
      : await deriveWrappingAesKeyV1(shared, b64ToBytes(wrappedEntry.salt));
    const decParams = isV2
      ? { name: 'AES-GCM', iv: b64ToBytes(wrappedEntry.iv), additionalData: utf8(`mnu-wrap-v2|${keyId}`) }
      : { name: 'AES-GCM', iv: b64ToBytes(wrappedEntry.iv) };
    const raw = await subtle.decrypt(decParams, wrapKey, b64ToBytes(wrappedEntry.ct));
    const out = new Uint8Array(raw);
    if (out.byteLength !== 32) {
      out.fill(0);
      throw new Error('INVALID_CEK_LENGTH');
    }
    return out;
  }

  async function signTranscript(transcriptBytes, signPrivOrHandle) {
    const key = await importEcdsaPrivateKey(signPrivOrHandle.signKey || signPrivOrHandle);
    const crv = signPrivOrHandle.signCrv || (signPrivOrHandle.crv) || 'P-384';
    const hash = crv === 'P-384' ? 'SHA-384' : 'SHA-256';
    const sig = await subtle.sign({ name: 'ECDSA', hash }, key, transcriptBytes);
    return bytesToB64(new Uint8Array(sig));
  }

  async function verifyTranscript(transcriptBytes, signatureB64, senderSignPubJwk) {
    if (!signatureB64 || !senderSignPubJwk || !senderSignPubJwk.x) return 'unverified';
    try {
      const pub = await importEcdsaPublicKey(senderSignPubJwk);
      const hash = senderSignPubJwk.crv === 'P-384' ? 'SHA-384' : 'SHA-256';
      const ok = await subtle.verify({ name: 'ECDSA', hash }, pub, b64ToBytes(signatureB64), transcriptBytes);
      return ok ? 'verified' : 'forged';
    } catch (_) {
      return 'forged';
    }
  }

  // Encrypt + Sign Message & Optional Image (E2EE v2)
  async function encryptAndSignMessage(opts) {
    ensureCrypto();
    const { plaintext, recipients, imageBytes, threadTokenHash, senderRole, signPrivateKey } = opts;
    if (!Array.isArray(recipients) || !recipients.length) throw new Error('NO_RECIPIENTS');
    if (!signPrivateKey) throw new Error('SIGN_KEY_REQUIRED');

    const cekBytes = randomBytes(32);
    try {
      const cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['encrypt']);

      const iv = randomBytes(12);
      const msgAad = buildPayloadAad(threadTokenHash, senderRole, 'msg');
      const ctBuf = await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: msgAad }, cekKey, utf8(plaintext || ''));

      let imageCipherBytes = null;
      let imageIvB64 = null;
      let imageSizeBytes = null;
      let imageSha384B64 = null;
      if (imageBytes && imageBytes.byteLength > 0) {
        const imgIv = randomBytes(12);
        const imgAad = buildPayloadAad(threadTokenHash, senderRole, 'img');
        const imgCtBuf = await subtle.encrypt({ name: 'AES-GCM', iv: imgIv, additionalData: imgAad }, cekKey, imageBytes);
        imageCipherBytes = new Uint8Array(imgCtBuf);
        if (imageCipherBytes.byteLength > HARD_MAX_CIPHER_BYTES) throw new Error('IMAGE_TOO_LARGE');
        imageIvB64 = bytesToB64(imgIv);
        imageSizeBytes = imageCipherBytes.byteLength;
        imageSha384B64 = await sha384B64(imageCipherBytes);
      }

      const wrappedKeys = {};
      for (const rec of recipients) {
        if (!rec || !rec.keyId || !rec.publicKeyJwk) continue;
        wrappedKeys[rec.keyId] = await wrapCekForRecipient(cekBytes, rec.keyId, rec.publicKeyJwk);
      }
      if (!Object.keys(wrappedKeys).length) throw new Error('NO_WRAPPED_KEYS');

      const ciphertext_b64 = bytesToB64(new Uint8Array(ctBuf));
      const iv_b64 = bytesToB64(iv);
      const transcript = buildSignatureTranscript({
        threadTokenHash,
        senderRole,
        iv_b64,
        ciphertext_b64,
        image_iv_b64: imageIvB64,
        image_sha384_b64: imageSha384B64
      });
      const signature_b64 = await signTranscript(transcript, signPrivateKey);

      return {
        crypto_version: 2,
        ciphertext_b64,
        iv_b64,
        wrapped_keys: wrappedKeys,
        signature_b64,
        has_image: Boolean(imageCipherBytes),
        image_iv_b64: imageIvB64,
        image_size_bytes: imageSizeBytes,
        image_sha384_b64: imageSha384B64,
        imageCipherBytes
      };
    } finally {
      cekBytes.fill(0);
    }
  }

  async function encryptFieldForRecipients(text, recipients, threadTokenHash) {
    ensureCrypto();
    const clean = String(text || '').trim();
    if (!clean) return null;
    const cekBytes = randomBytes(32);
    try {
      const cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['encrypt']);
      const iv = randomBytes(12);
      const aad = buildPayloadAad(threadTokenHash, 'student', 'name');
      const ctBuf = await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, cekKey, utf8(clean));
      const wrappedKeys = {};
      for (const rec of recipients) {
        if (!rec || !rec.keyId || !rec.publicKeyJwk) continue;
        wrappedKeys[rec.keyId] = await wrapCekForRecipient(cekBytes, rec.keyId, rec.publicKeyJwk);
      }
      return { v: 2, ct: bytesToB64(new Uint8Array(ctBuf)), iv: bytesToB64(iv), keys: wrappedKeys };
    } finally {
      cekBytes.fill(0);
    }
  }

  async function decryptAndVerifyMessage(opts) {
    ensureCrypto();
    const { msg, keyId, myPrivateHandle, threadTokenHash, senderSignPubJwk } = opts;
    const wrapped = msg && msg.wrapped_keys ? msg.wrapped_keys[keyId] : null;
    if (!wrapped) return { ok: false, error: 'NO_KEY_FOR_RECIPIENT', text: '', sigStatus: 'unverified' };

    const cekBytes = await unwrapCekForRecipient(wrapped, keyId, myPrivateHandle);
    let cekKey = null;
    try {
      cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    } finally {
      cekBytes.fill(0);
    }
    const isV2 = Number(msg.crypto_version || 1) >= 2;
    const decParams = isV2
      ? { name: 'AES-GCM', iv: b64ToBytes(msg.iv_b64), additionalData: buildPayloadAad(threadTokenHash, msg.sender_role, 'msg') }
      : { name: 'AES-GCM', iv: b64ToBytes(msg.iv_b64) };
    const ptBuf = await subtle.decrypt(decParams, cekKey, b64ToBytes(msg.ciphertext_b64));

    let sigStatus = 'unverified';
    if (isV2 && msg.signature_b64) {
      const transcript = buildSignatureTranscript({
        threadTokenHash,
        senderRole: msg.sender_role,
        iv_b64: msg.iv_b64,
        ciphertext_b64: msg.ciphertext_b64,
        image_iv_b64: msg.image_iv_b64 || '',
        image_sha384_b64: msg.image_sha384_b64 || ''
      });
      sigStatus = await verifyTranscript(transcript, msg.signature_b64, senderSignPubJwk || msg.sender_sign_pub_key_jwk);
    }

    return {
      ok: true,
      text: new TextDecoder().decode(ptBuf),
      cekKey,
      sigStatus,
      isV2
    };
  }

  async function decryptFieldForRecipient(fieldObj, keyId, myPrivateHandle, threadTokenHash) {
    if (!fieldObj || !fieldObj.ct || !fieldObj.iv || !fieldObj.keys) return '';
    try {
      const wrapped = fieldObj.keys[keyId];
      if (!wrapped) return '';
      const cekBytes = await unwrapCekForRecipient(wrapped, keyId, myPrivateHandle);
      let cekKey = null;
      try {
        cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['decrypt']);
      } finally {
        cekBytes.fill(0);
      }
      const isV2 = Number(fieldObj.v || 1) >= 2;
      const params = isV2
        ? { name: 'AES-GCM', iv: b64ToBytes(fieldObj.iv), additionalData: buildPayloadAad(threadTokenHash, 'student', 'name') }
        : { name: 'AES-GCM', iv: b64ToBytes(fieldObj.iv) };
      const pt = await subtle.decrypt(params, cekKey, b64ToBytes(fieldObj.ct));
      return new TextDecoder().decode(pt);
    } catch (_) {
      return '';
    }
  }

  async function decryptVerifiedImageBytes(opts) {
    ensureCrypto();
    const { cipherBytes, cekKey, cekBytes, imageIvB64, threadTokenHash, senderRole, expectedSha384B64, isV2 } = opts;
    if (isV2 && expectedSha384B64) {
      const actualHash = await sha384B64(cipherBytes);
      if (actualHash !== expectedSha384B64) throw new Error('IMAGE_HASH_MISMATCH');
    }
    const keyHandle = cekKey instanceof CryptoKey
      ? cekKey
      : await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    const params = isV2
      ? { name: 'AES-GCM', iv: b64ToBytes(imageIvB64), additionalData: buildPayloadAad(threadTokenHash, senderRole, 'img') }
      : { name: 'AES-GCM', iv: b64ToBytes(imageIvB64) };
    const plainBuf = await subtle.decrypt(params, keyHandle, cipherBytes);
    return new Uint8Array(plainBuf);
  }

  function detectImageMime(bytes) {
    if (!bytes || bytes.length < 12) return null;
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
        bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) {
      return 'image/webp';
    }
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47 &&
        bytes[4] === 0x0D && bytes[5] === 0x0A && bytes[6] === 0x1A && bytes[7] === 0x0A) {
      return 'image/png';
    }
    if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) {
      return 'image/jpeg';
    }
    return null;
  }

  async function rewrapWrappedKeysMap(wrappedKeys, myKeyId, myPrivateHandle, missingRecipients) {
    if (!wrappedKeys || !wrappedKeys[myKeyId]) return null;
    const cekBytes = await unwrapCekForRecipient(wrappedKeys[myKeyId], myKeyId, myPrivateHandle);
    try {
      const addKeys = {};
      for (const rec of missingRecipients) {
        if (!rec || !rec.keyId || !rec.publicKeyJwk || rec.keyId === 'student') continue;
        if (wrappedKeys[rec.keyId]) continue;
        addKeys[rec.keyId] = await wrapCekForRecipient(cekBytes, rec.keyId, rec.publicKeyJwk);
      }
      return Object.keys(addKeys).length ? addKeys : null;
    } finally {
      cekBytes.fill(0);
    }
  }

  // Admin Vault Private Key Backup (PBKDF2-SHA-512 600k + AES-256-GCM AAD, backward-compat v1)
  async function deriveVaultKey(passphrase, saltBytes, iters, hashAlg) {
    const baseKey = await subtle.importKey('raw', utf8(passphrase), 'PBKDF2', false, ['deriveKey']);
    return subtle.deriveKey(
      { name: 'PBKDF2', hash: hashAlg, salt: saltBytes, iterations: iters },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function wrapVaultBundleV2(bundle, passphrase, username, iters = DEFAULT_KDF_ITERS) {
    ensureCrypto();
    if (!passphrase || passphrase.length < 10) throw new Error('PASSPHRASE_TOO_SHORT');
    const salt = randomBytes(16);
    const iv = randomBytes(12);
    const kKey = await deriveVaultKey(passphrase, salt, iters, 'SHA-512');
    const aad = utf8(`mnu-vault-v2|${String(username || '').toLowerCase()}`);
    const pt = utf8(JSON.stringify(bundle));
    const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, kKey, pt));
    const packed = new Uint8Array(iv.length + ct.length);
    packed.set(iv, 0);
    packed.set(ct, iv.length);
    return {
      enc_private_key: bytesToB64(packed),
      key_kdf_salt: bytesToB64(salt),
      key_kdf_iters: iters,
      crypto_version: 2
    };
  }

  async function unwrapVaultBundle(encB64, passphrase, saltB64, iters, cryptoVersion, username) {
    ensureCrypto();
    const packed = b64ToBytes(encB64);
    if (packed.length < 28) throw new Error('BAD_VAULT');
    const iv = packed.slice(0, 12);
    const ct = packed.slice(12);
    const salt = b64ToBytes(saltB64);
    const nIters = Number(iters) || DEFAULT_KDF_ITERS;
    const isV2 = Number(cryptoVersion || 1) >= 2;
    const kKey = await deriveVaultKey(passphrase, salt, nIters, isV2 ? 'SHA-512' : 'SHA-256');
    const params = isV2
      ? { name: 'AES-GCM', iv, additionalData: utf8(`mnu-vault-v2|${String(username || '').toLowerCase()}`) }
      : { name: 'AES-GCM', iv };
    const pt = await subtle.decrypt(params, kKey, ct);
    const parsed = JSON.parse(new TextDecoder().decode(pt));
    if (parsed && parsed.v === 2 && parsed.privateKeyJwk) return parsed;
    return { v: 1, privateKeyJwk: parsed };
  }

  // =========================================================================
  // STUDENT SECURE INDEXEDDB VAULT (Non-Extractable Device Wrapping Key!)
  // Zero plaintext private keys or thread tokens stored in localStorage!
  // =========================================================================
  let memFallbackState = null;

  function openVaultDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('NO_IDB')); return; }
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IDB_OPEN_FAILED'));
    });
  }

  function idbGet(db, key) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function idbPut(db, key, val) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const req = tx.objectStore(IDB_STORE).put(val, key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async function getOrCreateDeviceKey(db) {
    let key = await idbGet(db, 'device_kwk');
    if (key instanceof CryptoKey) return key;
    key = await subtle.generateKey(
      { name: 'AES-GCM', length: 256 },
      false, // STRICTLY NON-EXTRACTABLE! Cannot be exported by JS or DevTools!
      ['encrypt', 'decrypt']
    );
    await idbPut(db, 'device_kwk', key);
    return key;
  }

  function wipeIdentityBundleScalars(id) {
    if (!id || typeof id !== 'object') return;
    try { if (id.privateKeyJwk && typeof id.privateKeyJwk === 'object') id.privateKeyJwk.d = ''; } catch (_) {}
    try { if (id.signPrivateKeyJwk && typeof id.signPrivateKeyJwk === 'object') id.signPrivateKeyJwk.d = ''; } catch (_) {}
  }

  async function buildRuntimeStudentProjection(rawState) {
    const threads = Array.isArray(rawState && rawState.threads) ? rawState.threads.slice(0, 25) : [];
    const pinnedAdminKeys = rawState && rawState.pinnedAdminKeys && typeof rawState.pinnedAdminKeys === 'object'
      ? { ...rawState.pinnedAdminKeys }
      : {};
    const id = rawState && rawState.identity ? rawState.identity : null;
    if (!id || !id.publicKeyJwk || !id.privateKeyJwk) {
      return { publicIdentity: null, runtimeHandles: null, threads, pinnedAdminKeys };
    }
    const publicIdentity = {
      v: id.signPublicKeyJwk ? 2 : 1,
      publicKeyJwk: { kty: 'EC', crv: id.publicKeyJwk.crv || 'P-384', x: id.publicKeyJwk.x, y: id.publicKeyJwk.y },
      signPublicKeyJwk: id.signPublicKeyJwk
        ? { kty: 'EC', crv: id.signPublicKeyJwk.crv || 'P-384', x: id.signPublicKeyJwk.x, y: id.signPublicKeyJwk.y }
        : null
    };
    const runtimeHandles = await importRuntimePrivateHandles(id);
    wipeIdentityBundleScalars(id);
    return { publicIdentity, runtimeHandles, threads, pinnedAdminKeys };
  }

  async function loadStudentVaultState() {
    ensureCrypto();
    try {
      const db = await openVaultDb();
      const devKey = await getOrCreateDeviceKey(db);
      const enc = await idbGet(db, 'state_enc');
      if (enc && enc.iv && enc.ct) {
        const pt = await subtle.decrypt(
          { name: 'AES-GCM', iv: new Uint8Array(enc.iv), additionalData: utf8('mnu-student-idb-v2') },
          devKey,
          new Uint8Array(enc.ct)
        );
        const state = JSON.parse(new TextDecoder().decode(pt));
        purgeLegacyLocalStorage();
        return {
          identity: state.identity || null,
          threads: Array.isArray(state.threads) ? state.threads.slice(0, 25) : [],
          pinnedAdminKeys: state.pinnedAdminKeys && typeof state.pinnedAdminKeys === 'object' ? state.pinnedAdminKeys : {}
        };
      }
      // Auto-migrate any legacy plaintext localStorage data into encrypted IndexedDB and wipe localStorage!
      const migrated = readLegacyLocalStorage();
      if (migrated.identity || migrated.threads.length) {
        const wrapped = { identity: migrated.identity, threads: migrated.threads, pinnedAdminKeys: {} };
        await saveStudentVaultState(wrapped);
        purgeLegacyLocalStorage();
        return wrapped;
      }
      return { identity: null, threads: [], pinnedAdminKeys: {} };
    } catch (_) {
      return memFallbackState || { identity: null, threads: [], pinnedAdminKeys: {} };
    }
  }

  async function saveStudentVaultState(stateObj) {
    ensureCrypto();
    const clean = {
      identity: stateObj && stateObj.identity ? stateObj.identity : null,
      threads: Array.isArray(stateObj && stateObj.threads) ? stateObj.threads.slice(0, 25) : [],
      pinnedAdminKeys: stateObj && stateObj.pinnedAdminKeys && typeof stateObj.pinnedAdminKeys === 'object'
        ? stateObj.pinnedAdminKeys
        : {}
    };
    try {
      const db = await openVaultDb();
      const devKey = await getOrCreateDeviceKey(db);
      const iv = randomBytes(12);
      const ct = await subtle.encrypt(
        { name: 'AES-GCM', iv, additionalData: utf8('mnu-student-idb-v2') },
        devKey,
        utf8(JSON.stringify(clean))
      );
      await idbPut(db, 'state_enc', { iv: Array.from(iv), ct: Array.from(new Uint8Array(ct)) });
      memFallbackState = null; // Zero raw private keys in module RAM once persisted to IndexedDB!
      purgeLegacyLocalStorage();
    } catch (_) {
      memFallbackState = clean;
    }
  }

  async function loadStudentRuntimeVault() {
    const raw = await loadStudentVaultState();
    return buildRuntimeStudentProjection(raw);
  }

  async function ensureStudentIdentityInVault() {
    const raw = await loadStudentVaultState();
    const cur = raw.identity;
    if (!cur || !cur.publicKeyJwk || !cur.privateKeyJwk || !cur.signPublicKeyJwk || !cur.signPrivateKeyJwk) {
      const fresh = await generateIdentityBundle();
      if (cur && cur.publicKeyJwk && cur.privateKeyJwk && Array.isArray(raw.threads) && raw.threads.length > 0) {
        raw.identity = {
          v: 2,
          publicKeyJwk: cur.publicKeyJwk,
          privateKeyJwk: cur.privateKeyJwk,
          signPublicKeyJwk: fresh.signPublicKeyJwk,
          signPrivateKeyJwk: fresh.signPrivateKeyJwk
        };
      } else {
        raw.identity = fresh;
      }
      await saveStudentVaultState(raw);
    }
    return buildRuntimeStudentProjection(raw);
  }

  async function saveStudentVaultMetadata(patch) {
    const raw = await loadStudentVaultState();
    try {
      if (patch && Array.isArray(patch.threads)) raw.threads = patch.threads.slice(0, 25);
      if (patch && patch.pinnedAdminKeys && typeof patch.pinnedAdminKeys === 'object') {
        raw.pinnedAdminKeys = patch.pinnedAdminKeys;
      }
      await saveStudentVaultState(raw);
    } finally {
      wipeIdentityBundleScalars(raw.identity);
    }
  }

  async function exportStudentBackupFromIdb(passphrase) {
    const raw = await loadStudentVaultState();
    try {
      if (!raw.identity && (!raw.threads || !raw.threads.length)) {
        throw new Error('EMPTY_VAULT');
      }
      return await exportPassphraseBackup(raw, passphrase);
    } finally {
      wipeIdentityBundleScalars(raw.identity);
    }
  }

  async function importAndPersistStudentBackup(code, passphrase) {
    const restored = await importPassphraseBackup(code, passphrase);
    const existing = await loadStudentVaultState();
    const merged = {
      identity: restored.identity,
      threads: restored.threads,
      pinnedAdminKeys: existing.pinnedAdminKeys || {}
    };
    wipeIdentityBundleScalars(existing.identity);
    await saveStudentVaultState(merged);
    return buildRuntimeStudentProjection(merged);
  }

  function readLegacyLocalStorage() {
    let identity = null;
    let threads = [];
    try {
      const rawId = localStorage.getItem(LEGACY_ID_KEY);
      if (rawId) identity = JSON.parse(rawId);
      const rawT = localStorage.getItem(LEGACY_THREADS_KEY);
      if (rawT) {
        const parsed = JSON.parse(rawT);
        if (Array.isArray(parsed)) threads = parsed.filter((x) => x && x.thread_id && x.token);
      }
    } catch (_) {}
    return { identity, threads };
  }

  function purgeLegacyLocalStorage() {
    try { localStorage.removeItem(LEGACY_ID_KEY); } catch (_) {}
    try { localStorage.removeItem(LEGACY_THREADS_KEY); } catch (_) {}
  }

  // Passphrase-Encrypted Portable Recovery Backup (PBKDF2-SHA-512 300k + AES-256-GCM)
  async function exportPassphraseBackup(stateObj, passphrase) {
    ensureCrypto();
    if (!passphrase || passphrase.length < 8) throw new Error('PASSPHRASE_TOO_SHORT');
    const salt = randomBytes(16);
    const iv = randomBytes(12);
    const key = await deriveVaultKey(passphrase, salt, BACKUP_KDF_ITERS, 'SHA-512');
    const aad = utf8('mnu-student-backup-v2');
    const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, key, utf8(JSON.stringify({
      v: 2,
      identity: stateObj.identity,
      threads: stateObj.threads
    }))));
    return 'MNU-E2EE-V2:' + bytesToB64(utf8(JSON.stringify({
      s: bytesToB64(salt),
      i: BACKUP_KDF_ITERS,
      iv: bytesToB64(iv),
      ct: bytesToB64(ct)
    })));
  }

  async function importPassphraseBackup(code, passphrase) {
    ensureCrypto();
    const raw = String(code || '').trim();
    if (!raw.startsWith('MNU-E2EE-V2:')) throw new Error('BAD_BACKUP_FORMAT');
    const env = JSON.parse(new TextDecoder().decode(b64ToBytes(raw.slice('MNU-E2EE-V2:'.length))));
    const key = await deriveVaultKey(passphrase, b64ToBytes(env.s), Number(env.i) || BACKUP_KDF_ITERS, 'SHA-512');
    const pt = await subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(env.iv), additionalData: utf8('mnu-student-backup-v2') },
      key,
      b64ToBytes(env.ct)
    );
    const parsed = JSON.parse(new TextDecoder().decode(pt));
    if (!parsed || !parsed.identity || !Array.isArray(parsed.threads)) throw new Error('BAD_BACKUP_DATA');
    return { identity: parsed.identity, threads: parsed.threads };
  }

  // Image Sanitization & EXIF-Stripping Compression via Canvas (rejects SVG/scripts!)
  function loadBitmapOrImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('INVALID_IMAGE')); };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), mime, quality));
  }

  async function prepareSanitizedImage(file) {
    if (!file || !file.type || !/^image\/(jpeg|jpg|png|webp|gif|bmp|avif|heic|heif)$/i.test(file.type)) {
      throw new Error('UNSUPPORTED_IMAGE_TYPE');
    }
    if (file.size > 15 * 1024 * 1024) throw new Error('SOURCE_IMAGE_TOO_LARGE');
    const img = await loadBitmapOrImage(file);
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) throw new Error('INVALID_IMAGE');

    const attempts = [
      { maxEdge: MAX_IMAGE_EDGE, quality: 0.82 },
      { maxEdge: 1024, quality: 0.74 },
      { maxEdge: 820, quality: 0.66 }
    ];
    for (const att of attempts) {
      const scale = Math.min(1, att.maxEdge / Math.max(srcW, srcH));
      const w = Math.max(1, Math.round(srcW * scale));
      const h = Math.max(1, Math.round(srcH * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      let blob = await canvasToBlob(canvas, 'image/webp', att.quality);
      if (!blob || blob.type !== 'image/webp') blob = await canvasToBlob(canvas, 'image/jpeg', att.quality);
      if (blob && blob.size > 0 && blob.size <= MAX_IMAGE_BYTES) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        return { bytes, mime: blob.type || 'image/jpeg', width: w, height: h, sizeBytes: bytes.byteLength };
      }
    }
    throw new Error('IMAGE_TOO_LARGE');
  }

  // Edge Function Encrypted Media Upload / Download / Atomic Delete / Orphan Sweep
  async function uploadEncryptedImage(opts) {
    const headers = {
      apikey: opts.apiKey,
      'x-chat-action': 'upload',
      'x-thread-id': opts.threadId,
      'x-message-id': opts.messageId,
      'Content-Type': 'application/octet-stream'
    };
    if (opts.adminToken) headers['x-admin-token'] = opts.adminToken;
    else if (opts.threadToken) headers['x-thread-token'] = opts.threadToken;
    const res = await fetch(`${opts.supabaseUrl}/functions/v1/chat-media`, {
      method: 'POST', headers, body: opts.cipherBytes
    });
    const data = await res.json().catch(() => ({ ok: false }));
    if (!res.ok || !data.ok) throw new Error(data.error || `UPLOAD_HTTP_${res.status}`);
    return data;
  }

  async function downloadEncryptedImage(opts) {
    const headers = {
      apikey: opts.apiKey,
      'x-chat-action': 'download',
      'x-thread-id': opts.threadId,
      'x-message-id': opts.messageId
    };
    if (opts.adminToken) headers['x-admin-token'] = opts.adminToken;
    else if (opts.threadToken) headers['x-thread-token'] = opts.threadToken;
    const res = await fetch(`${opts.supabaseUrl}/functions/v1/chat-media`, { method: 'POST', headers });
    if (!res.ok) throw new Error(`DOWNLOAD_HTTP_${res.status}`);
    return new Uint8Array(await res.arrayBuffer());
  }

  async function deleteThreadAtomicOwner(opts) {
    const res = await fetch(`${opts.supabaseUrl}/functions/v1/chat-media`, {
      method: 'POST',
      headers: {
        apikey: opts.apiKey,
        'x-chat-action': 'delete_thread',
        'x-thread-id': opts.threadId,
        'x-admin-token': opts.adminToken
      }
    });
    const data = await res.json().catch(() => ({ ok: false }));
    if (!res.ok || !data.ok) throw new Error(data.error || `DELETE_HTTP_${res.status}`);
    return data;
  }

  async function cleanupOrphanMediaOwner(opts) {
    const res = await fetch(`${opts.supabaseUrl}/functions/v1/chat-media`, {
      method: 'POST',
      headers: {
        apikey: opts.apiKey,
        'x-chat-action': 'cleanup_orphans',
        'x-admin-token': opts.adminToken
      }
    });
    const data = await res.json().catch(() => ({ ok: false }));
    if (!res.ok || !data.ok) throw new Error(data.error || `SWEEP_HTTP_${res.status}`);
    return data;
  }

  window.MNU_CHAT_CRYPTO = {
    CRYPTO_VERSION: 2,
    DEFAULT_KDF_ITERS,
    sha256Hex,
    sha384B64,
    generateThreadSecret,
    generateIdentityBundle,
    importRuntimePrivateHandles,
    computeSafetyFingerprint,
    encryptAndSignMessage,
    encryptFieldForRecipients,
    decryptAndVerifyMessage,
    decryptFieldForRecipient,
    decryptVerifiedImageBytes,
    detectImageMime,
    rewrapWrappedKeysMap,
    wrapVaultBundleV2,
    unwrapVaultBundle,
    loadStudentVaultState,
    saveStudentVaultState,
    loadStudentRuntimeVault,
    ensureStudentIdentityInVault,
    saveStudentVaultMetadata,
    exportStudentBackupFromIdb,
    importAndPersistStudentBackup,
    exportPassphraseBackup,
    importPassphraseBackup,
    prepareSanitizedImage,
    uploadEncryptedImage,
    downloadEncryptedImage,
    deleteThreadAtomicOwner,
    cleanupOrphanMediaOwner
  };
})();
