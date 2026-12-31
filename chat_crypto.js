/* ============================================================================
   MNU·AI End-to-End Encryption (E2EE) Module — Zero Dependencies
   Pure Web Crypto API: ECDH P-256 (ephemeral per message) + HKDF-SHA-256
   + AES-256-GCM (messages, optional names, and EXIF-stripped image blobs)
   + PBKDF2-SHA-256 (600,000 iterations) for Admin Vault private-key backup.
   ============================================================================ */
(function () {
  'use strict';

  const subtle = window.crypto && window.crypto.subtle;
  const HKDF_INFO = new TextEncoder().encode('mnu-e2ee-wrap-v1');
  const DEFAULT_KDF_ITERS = 600000;
  const MAX_IMAGE_EDGE = 1280;
  const MAX_IMAGE_BYTES = 1887436; // ~1.8 MB compressed before encryption
  const HARD_MAX_CIPHER_BYTES = 2500000;

  function ensureCrypto() {
    if (!subtle || !window.crypto.getRandomValues) {
      throw new Error('WEBCRYPTO_UNAVAILABLE');
    }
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
    const data = new TextEncoder().encode(String(text || ''));
    const digest = await subtle.digest('SHA-256', data);
    return bytesToHex(new Uint8Array(digest));
  }

  function generateThreadSecret() {
    ensureCrypto();
    return bytesToHex(randomBytes(32)); // 256-bit random token (64 hex chars)
  }

  async function generateIdentityKeyPair() {
    ensureCrypto();
    const kp = await subtle.generateKey(
      { name: 'ECDH', namedCurve: 'P-256' },
      true,
      ['deriveBits']
    );
    const fullPub = await subtle.exportKey('jwk', kp.publicKey);
    const priv = await subtle.exportKey('jwk', kp.privateKey);
    const publicKeyJwk = { kty: 'EC', crv: 'P-256', x: fullPub.x, y: fullPub.y };
    const privateKeyJwk = { kty: 'EC', crv: 'P-256', x: priv.x, y: priv.y, d: priv.d };
    return { publicKeyJwk, privateKeyJwk };
  }

  async function importPublicKey(pubJwk) {
    const clean = { kty: 'EC', crv: 'P-256', x: pubJwk.x, y: pubJwk.y };
    return subtle.importKey('jwk', clean, { name: 'ECDH', namedCurve: 'P-256' }, true, []);
  }

  async function importPrivateKey(privJwk) {
    const clean = { kty: 'EC', crv: 'P-256', x: privJwk.x, y: privJwk.y, d: privJwk.d };
    return subtle.importKey('jwk', clean, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
  }

  async function deriveWrappingAesKey(sharedBits, saltBytes) {
    const hkdfKey = await subtle.importKey('raw', sharedBits, 'HKDF', false, ['deriveKey']);
    return subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: saltBytes, info: HKDF_INFO },
      hkdfKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function wrapCekForPublicKey(cekBytes, recipientPubJwk) {
    const ephem = await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
    const recipPub = await importPublicKey(recipientPubJwk);
    const shared = await subtle.deriveBits({ name: 'ECDH', public: recipPub }, ephem.privateKey, 256);
    const salt = randomBytes(16);
    const wrapKey = await deriveWrappingAesKey(shared, salt);
    const iv = randomBytes(12);
    const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, wrapKey, cekBytes);
    const epkRaw = await subtle.exportKey('jwk', ephem.publicKey);
    return {
      epk: { kty: 'EC', crv: 'P-256', x: epkRaw.x, y: epkRaw.y },
      salt: bytesToB64(salt),
      iv: bytesToB64(iv),
      ct: bytesToB64(new Uint8Array(ct))
    };
  }

  async function unwrapCekWithPrivateKey(wrappedEntry, myPrivJwk) {
    if (!wrappedEntry || !wrappedEntry.epk || !wrappedEntry.salt || !wrappedEntry.iv || !wrappedEntry.ct) {
      throw new Error('KEY_MISSING');
    }
    const myPriv = await importPrivateKey(myPrivJwk);
    const ephemPub = await importPublicKey(wrappedEntry.epk);
    const shared = await subtle.deriveBits({ name: 'ECDH', public: ephemPub }, myPriv, 256);
    const wrapKey = await deriveWrappingAesKey(shared, b64ToBytes(wrappedEntry.salt));
    const raw = await subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(wrappedEntry.iv) },
      wrapKey,
      b64ToBytes(wrappedEntry.ct)
    );
    return new Uint8Array(raw);
  }

  async function encryptMessageForRecipients(plaintext, recipients, imageBytes) {
    ensureCrypto();
    if (!Array.isArray(recipients) || !recipients.length) {
      throw new Error('NO_RECIPIENTS');
    }
    const cekBytes = randomBytes(32);
    const cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['encrypt']);

    const iv = randomBytes(12);
    const encoded = new TextEncoder().encode(String(plaintext || ''));
    const ctBuf = await subtle.encrypt({ name: 'AES-GCM', iv }, cekKey, encoded);

    let imageCipherBytes = null;
    let imageIvB64 = null;
    let imageSizeBytes = null;
    if (imageBytes && imageBytes.byteLength > 0) {
      const imgIv = randomBytes(12);
      const imgCtBuf = await subtle.encrypt({ name: 'AES-GCM', iv: imgIv }, cekKey, imageBytes);
      imageCipherBytes = new Uint8Array(imgCtBuf);
      if (imageCipherBytes.byteLength > HARD_MAX_CIPHER_BYTES) {
        throw new Error('IMAGE_TOO_LARGE');
      }
      imageIvB64 = bytesToB64(imgIv);
      imageSizeBytes = imageCipherBytes.byteLength;
    }

    const wrappedKeys = {};
    for (const rec of recipients) {
      if (!rec || !rec.keyId || !rec.publicKeyJwk) continue;
      wrappedKeys[rec.keyId] = await wrapCekForPublicKey(cekBytes, rec.publicKeyJwk);
    }
    if (!Object.keys(wrappedKeys).length) throw new Error('NO_WRAPPED_KEYS');

    return {
      ciphertext_b64: bytesToB64(new Uint8Array(ctBuf)),
      iv_b64: bytesToB64(iv),
      wrapped_keys: wrappedKeys,
      has_image: Boolean(imageCipherBytes),
      image_iv_b64: imageIvB64,
      image_size_bytes: imageSizeBytes,
      imageCipherBytes
    };
  }

  async function encryptFieldForRecipients(text, recipients) {
    const clean = String(text || '').trim();
    if (!clean) return null;
    const enc = await encryptMessageForRecipients(clean, recipients, null);
    return {
      ct: enc.ciphertext_b64,
      iv: enc.iv_b64,
      keys: enc.wrapped_keys
    };
  }

  async function decryptMessageForRecipient(msg, keyId, myPrivJwk) {
    ensureCrypto();
    const wrapped = msg && msg.wrapped_keys ? msg.wrapped_keys[keyId] : null;
    if (!wrapped) return { ok: false, error: 'NO_KEY_FOR_RECIPIENT', text: '' };
    const cekBytes = await unwrapCekWithPrivateKey(wrapped, myPrivJwk);
    const cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    const ptBuf = await subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(msg.iv_b64) },
      cekKey,
      b64ToBytes(msg.ciphertext_b64)
    );
    return {
      ok: true,
      text: new TextDecoder().decode(ptBuf),
      cekBytes
    };
  }

  async function decryptFieldForRecipient(fieldObj, keyId, myPrivJwk) {
    if (!fieldObj || !fieldObj.ct || !fieldObj.iv || !fieldObj.keys) return '';
    try {
      const res = await decryptMessageForRecipient(
        { ciphertext_b64: fieldObj.ct, iv_b64: fieldObj.iv, wrapped_keys: fieldObj.keys },
        keyId,
        myPrivJwk
      );
      return res.ok ? res.text : '';
    } catch (_) {
      return '';
    }
  }

  async function decryptImageBytes(cipherBytes, cekBytes, imageIvB64) {
    ensureCrypto();
    const cekKey = await subtle.importKey('raw', cekBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    const plainBuf = await subtle.decrypt(
      { name: 'AES-GCM', iv: b64ToBytes(imageIvB64) },
      cekKey,
      cipherBytes
    );
    return new Uint8Array(plainBuf);
  }

  function detectImageMime(bytes) {
    if (!bytes || bytes.length < 12) return 'image/jpeg';
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
        bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) {
      return 'image/webp';
    }
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return 'image/png';
    return 'image/jpeg';
  }

  async function rewrapMessageKeys(msg, myKeyId, myPrivJwk, missingRecipients) {
    if (!msg || !msg.wrapped_keys || !msg.wrapped_keys[myKeyId]) return null;
    const cekBytes = await unwrapCekWithPrivateKey(msg.wrapped_keys[myKeyId], myPrivJwk);
    const addKeys = {};
    for (const rec of missingRecipients) {
      if (!rec || !rec.keyId || !rec.publicKeyJwk || rec.keyId === 'student') continue;
      if (msg.wrapped_keys[rec.keyId]) continue;
      addKeys[rec.keyId] = await wrapCekForPublicKey(cekBytes, rec.publicKeyJwk);
    }
    if (!Object.keys(addKeys).length) return null;
    return { message_id: msg.id, add_keys: addKeys };
  }

  // Admin Vault Private Key Backup (PBKDF2-SHA-256 600k + AES-256-GCM)
  async function deriveVaultKey(passphrase, saltBytes, iters) {
    const baseKey = await subtle.importKey(
      'raw',
      new TextEncoder().encode(String(passphrase || '')),
      'PBKDF2',
      false,
      ['deriveKey']
    );
    return subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: saltBytes, iterations: iters },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function wrapPrivateKeyForBackup(privateKeyJwk, passphrase, iters = DEFAULT_KDF_ITERS) {
    ensureCrypto();
    if (!passphrase || passphrase.length < 10) throw new Error('PASSPHRASE_TOO_SHORT');
    const salt = randomBytes(16);
    const iv = randomBytes(12);
    const kKey = await deriveVaultKey(passphrase, salt, iters);
    const pt = new TextEncoder().encode(JSON.stringify(privateKeyJwk));
    const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, kKey, pt));
    const packed = new Uint8Array(iv.length + ct.length);
    packed.set(iv, 0);
    packed.set(ct, iv.length);
    return {
      enc_private_key: bytesToB64(packed),
      key_kdf_salt: bytesToB64(salt),
      key_kdf_iters: iters
    };
  }

  async function unwrapPrivateKeyFromBackup(encB64, passphrase, saltB64, iters) {
    ensureCrypto();
    const packed = b64ToBytes(encB64);
    if (packed.length < 28) throw new Error('BAD_VAULT');
    const iv = packed.slice(0, 12);
    const ct = packed.slice(12);
    const salt = b64ToBytes(saltB64);
    const kKey = await deriveVaultKey(passphrase, salt, Number(iters) || DEFAULT_KDF_ITERS);
    const pt = await subtle.decrypt({ name: 'AES-GCM', iv }, kKey, ct);
    return JSON.parse(new TextDecoder().decode(pt));
  }

  // Image Sanitization & EXIF-Stripping Compression via Canvas (rejects SVG/scripts!)
  function loadBitmapOrImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('INVALID_IMAGE'));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    });
  }

  async function prepareSanitizedImage(file) {
    if (!file || !file.type || !/^image\/(jpeg|jpg|png|webp|gif|bmp|avif|heic|heif)$/i.test(file.type)) {
      throw new Error('UNSUPPORTED_IMAGE_TYPE');
    }
    if (file.size > 15 * 1024 * 1024) {
      throw new Error('SOURCE_IMAGE_TOO_LARGE');
    }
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
      if (!blob || blob.type !== 'image/webp') {
        blob = await canvasToBlob(canvas, 'image/jpeg', att.quality);
      }
      if (blob && blob.size > 0 && blob.size <= MAX_IMAGE_BYTES) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        return { bytes, mime: blob.type || 'image/jpeg', width: w, height: h, sizeBytes: bytes.byteLength };
      }
    }
    throw new Error('IMAGE_TOO_LARGE');
  }

  // Edge Function Encrypted Media Upload / Download / Delete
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
      method: 'POST',
      headers,
      body: opts.cipherBytes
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

    const res = await fetch(`${opts.supabaseUrl}/functions/v1/chat-media`, {
      method: 'POST',
      headers
    });
    if (!res.ok) throw new Error(`DOWNLOAD_HTTP_${res.status}`);
    return new Uint8Array(await res.arrayBuffer());
  }

  async function deleteEncryptedImagesOwner(opts) {
    if (!opts.paths || !opts.paths.length || !opts.adminToken) return;
    await fetch(`${opts.supabaseUrl}/functions/v1/chat-media`, {
      method: 'POST',
      headers: {
        apikey: opts.apiKey,
        'x-chat-action': 'delete',
        'x-admin-token': opts.adminToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ paths: opts.paths })
    }).catch(() => {});
  }

  window.MNU_CHAT_CRYPTO = {
    DEFAULT_KDF_ITERS,
    sha256Hex,
    generateThreadSecret,
    generateIdentityKeyPair,
    encryptMessageForRecipients,
    encryptFieldForRecipients,
    decryptMessageForRecipient,
    decryptFieldForRecipient,
    decryptImageBytes,
    detectImageMime,
    rewrapMessageKeys,
    wrapPrivateKeyForBackup,
    unwrapPrivateKeyFromBackup,
    prepareSanitizedImage,
    uploadEncryptedImage,
    downloadEncryptedImage,
    deleteEncryptedImagesOwner
  };
})();
