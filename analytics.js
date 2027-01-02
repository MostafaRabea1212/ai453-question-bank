(function () {
  'use strict';

  // =========================================================================
  // Supabase Private Analytics & Full 7-Group Owner Command Center
  // Publishable key only — zero secrets! PIN is bcrypt-hashed in Postgres.
  // =========================================================================
  const ANALYTICS_CONFIG = window.MNU_ANALYTICS_CONFIG || {
    supabaseUrl: 'https://zroganewqpxtxqcbwzxf.supabase.co',
    supabasePublishableKey: 'sb_publishable_E13oVrAUIpP9DtvTO8Qe_w_1nr-fmL5'
  };

  const VISITOR_ID_KEY = 'mnu_vid_v1';
  const SESSION_ID_KEY = 'mnu_sid_v2';
  const SESSION_LAST_AT_KEY = 'mnu_sid_last_at_v2';
  const HB_LAST_SENT_AT_KEY = 'mnu_hb_sent_at_v1';
  const SESSION_SPLIT_GAP_MS = 20 * 60 * 1000; // Rotate into a fresh session after 20+ min away!
  const IGNORE_OWNER_KEY = 'mnu_owner_ignore_v1';

  // Block automated QA browsers, crawlers & link-preview bots from inflating real student metrics
  function isAutomatedOrPreviewBot() {
    try {
      if (navigator && navigator.webdriver === true) return true;
      const ua = String((navigator && navigator.userAgent) || '');
      if (/HeadlessChrome|Playwright|Puppeteer|PhantomJS|Selenium|Googlebot|bingbot|YandexBot|Baiduspider|facebookexternalhit|WhatsApp\/|TelegramBot|Slackbot|Discordbot|Twitterbot|LinkedInBot|Applebot|curl\/|Wget\//i.test(ua)) {
        return true;
      }
    } catch (_) {}
    return false;
  }

  // Immediately purge any legacy plaintext PIN left in sessionStorage from older versions
  try {
    sessionStorage.removeItem('mnu_owner_pin_session_v1');
  } catch (_) {}

  const HEARTBEAT_INTERVAL_MS = 25000;
  const IDLE_TIMEOUT_MS = 180000;
  const DASHBOARD_REFRESH_MS = 15000;

  function isConfigured() {
    const key = ANALYTICS_CONFIG && (ANALYTICS_CONFIG.supabasePublishableKey || ANALYTICS_CONFIG.supabaseAnonKey);
    return Boolean(
      ANALYTICS_CONFIG &&
      ANALYTICS_CONFIG.supabaseUrl &&
      key &&
      /^https:\/\/.+\.supabase\.co\/?$/i.test(ANALYTICS_CONFIG.supabaseUrl.trim())
    );
  }

  function apiKey() {
    return String(ANALYTICS_CONFIG.supabasePublishableKey || ANALYTICS_CONFIG.supabaseAnonKey || '').trim();
  }

  function baseUrl() {
    return String(ANALYTICS_CONFIG.supabaseUrl || '').trim().replace(/\/+$/, '');
  }

  function randomId(prefix) {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return `${prefix}_${window.crypto.randomUUID().replace(/-/g, '')}`;
      }
    } catch (_) {}
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
  }

  function readCookieVal(name) {
    try {
      const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : '';
    } catch (_) {
      return '';
    }
  }

  function writePersistentCookie(name, value, days = 365) {
    try {
      const maxAge = Math.max(86400, Math.round(days * 86400));
      const sec = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${name}=${encodeURIComponent(String(value))}; path=/; max-age=${maxAge}; SameSite=Lax${sec}`;
    } catch (_) {}
  }

  function getOrCreateVisitorId() {
    try {
      let vid = localStorage.getItem(VISITOR_ID_KEY);
      if (!vid || vid.length < 10) {
        const cookieVid = readCookieVal(VISITOR_ID_KEY);
        if (cookieVid && cookieVid.length >= 10 && /^[A-Za-z0-9_-]+$/.test(cookieVid)) {
          vid = cookieVid;
        } else {
          vid = randomId('v');
        }
        try { localStorage.setItem(VISITOR_ID_KEY, vid); } catch (_) {}
      }
      writePersistentCookie(VISITOR_ID_KEY, vid, 400);
      return vid;
    } catch (_) {
      const cookieVid = readCookieVal(VISITOR_ID_KEY);
      if (cookieVid && cookieVid.length >= 10 && /^[A-Za-z0-9_-]+$/.test(cookieVid)) return cookieVid;
      const vid = randomId('v');
      writePersistentCookie(VISITOR_ID_KEY, vid, 400);
      return vid;
    }
  }

  let activeSessionId = '';

  // Share the active session across tabs via localStorage so opening 3 tabs = 1 real visit (not 3!)
  function getOrCreateSessionId() {
    const now = Date.now();
    try {
      let sid = localStorage.getItem(SESSION_ID_KEY);
      const lastAt = Number(localStorage.getItem(SESSION_LAST_AT_KEY) || 0);
      const expired = lastAt > 0 && now - lastAt > SESSION_SPLIT_GAP_MS;
      if (!sid || sid.length < 10 || expired) {
        sid = randomId('s');
        localStorage.setItem(SESSION_ID_KEY, sid);
      }
      localStorage.setItem(SESSION_LAST_AT_KEY, String(now));
      activeSessionId = sid;
      return sid;
    } catch (_) {
      try {
        let sid = sessionStorage.getItem(SESSION_ID_KEY);
        const lastAt = Number(sessionStorage.getItem(SESSION_LAST_AT_KEY) || 0);
        const expired = lastAt > 0 && now - lastAt > SESSION_SPLIT_GAP_MS;
        if (!sid || sid.length < 10 || expired) {
          sid = randomId('s');
          sessionStorage.setItem(SESSION_ID_KEY, sid);
        }
        sessionStorage.setItem(SESSION_LAST_AT_KEY, String(now));
        activeSessionId = sid;
        return sid;
      } catch (__) {
        if (!activeSessionId) activeSessionId = randomId('s');
        return activeSessionId;
      }
    }
  }

  function getActiveSessionId() {
    return getOrCreateSessionId();
  }

  function isOwnerIgnored() {
    try {
      return localStorage.getItem(IGNORE_OWNER_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function setOwnerIgnored(val) {
    try {
      if (val) localStorage.setItem(IGNORE_OWNER_KEY, '1');
      else localStorage.removeItem(IGNORE_OWNER_KEY);
    } catch (_) {}
  }

  // Rich Client Environment Detection (Device, OS, Browser incl. WhatsApp In-App, Referrer)
  function detectDeviceType() {
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'tablet';
    if (/Android|iPhone|iPod|Mobile/i.test(ua)) return 'mobile';
    return 'desktop';
  }

  function detectOsFamily() {
    const ua = navigator.userAgent || '';
    if (/Android/i.test(ua)) return 'android';
    if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Windows/i.test(ua)) return 'windows';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'macos';
    if (/Linux|X11|CrOS/i.test(ua)) return 'linux';
    return 'other';
  }

  function detectBrowserFamily() {
    const ua = navigator.userAgent || '';
    if (/WhatsApp/i.test(ua)) return 'whatsapp';
    if (/FBAN|FBAV|FB_IAB|Messenger/i.test(ua)) return 'facebook';
    if (/Telegram/i.test(ua)) return 'telegram';
    if (/Instagram/i.test(ua)) return 'instagram';
    if (/SamsungBrowser/i.test(ua)) return 'samsung';
    if (/EdgA?|EdgiOS/i.test(ua)) return 'edge';
    if (/Firefox|FxiOS/i.test(ua)) return 'firefox';
    if (/Chrome|CriOS/i.test(ua)) return 'chrome';
    if (/Safari/i.test(ua)) return 'safari';
    return 'other';
  }

  function detectReferrerSource(browserFamily) {
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = (params.get('utm_source') || params.get('ref') || '').toLowerCase();
      if (utm.includes('whatsapp') || utm === 'wa') return 'whatsapp';
      if (utm.includes('telegram') || utm === 'tg') return 'telegram';
      if (utm.includes('facebook') || utm === 'fb') return 'facebook';
    } catch (_) {}

    if (browserFamily === 'whatsapp') return 'whatsapp';
    if (browserFamily === 'telegram') return 'telegram';
    if (browserFamily === 'facebook') return 'facebook';

    const ref = String(document.referrer || '').toLowerCase();
    if (!ref) return 'direct';
    if (ref.includes('whatsapp') || ref.includes('wa.me')) return 'whatsapp';
    if (ref.includes('t.me') || ref.includes('telegram')) return 'telegram';
    if (ref.includes('facebook') || ref.includes('fb.com') || ref.includes('l.messenger')) return 'facebook';
    if (ref.includes('github.com') || ref.includes('github.io')) {
      try {
        if (new URL(ref).hostname === window.location.hostname) return 'direct';
      } catch (_) {}
      return 'github';
    }
    if (ref.includes('google.') || ref.includes('bing.') || ref.includes('duckduckgo.') || ref.includes('yahoo.')) return 'search';
    return 'other';
  }

  function getContext() {
    if (typeof window.getCurrentAnalyticsContext === 'function') {
      return window.getCurrentAnalyticsContext();
    }
    const s = typeof window.getCurrentAnalyticsSubject === 'function' ? window.getCurrentAnalyticsSubject() : 'home';
    return {
      subject: s || 'home',
      lectureNum: '',
      lectureLabel: '',
      section: s && s !== 'home' ? 'mcq' : 'home',
      item: '',
      theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
      viewMode: 'single'
    };
  }

  const visitorId = getOrCreateVisitorId();
  getOrCreateSessionId();
  const deviceType = detectDeviceType();
  const osFamily = detectOsFamily();
  const browserFamily = detectBrowserFamily();
  const referrerSource = detectReferrerSource(browserFamily);

  let pendingSeconds = 0;
  let lastInteractionAt = Date.now();
  let hasSentInitialBeat = false;

  function markInteraction() {
    lastInteractionAt = Date.now();
  }

  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((evt) => {
    window.addEventListener(evt, markInteraction, { passive: true });
  });

  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - lastInteractionAt > IDLE_TIMEOUT_MS) return;
    if (isOwnerIgnored()) return;
    pendingSeconds = Math.min(pendingSeconds + 1, 90);
  }, 1000);

  async function callRpc(fnName, payload, keepalive = false) {
    if (!isConfigured()) throw new Error('NOT_CONFIGURED');
    const res = await fetch(`${baseUrl()}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      keepalive,
      headers: {
        apikey: apiKey(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      let msg = `HTTP_${res.status}`;
      try {
        const errBody = await res.json();
        if (errBody && errBody.message) msg = errBody.message;
      } catch (_) {}
      throw new Error(msg);
    }
    return res.json();
  }

  function sendHeartbeat(forceKeepalive = false) {
    if (!isConfigured()) return;
    if (isOwnerIgnored() || isAutomatedOrPreviewBot()) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;

    // Never spawn an empty 0-second phantom session if the tab was never visible or stayed < 3s without interaction
    if (!hasSentInitialBeat && document.visibilityState !== 'visible' && pendingSeconds === 0) return;

    let delta = pendingSeconds;
    if (hasSentInitialBeat && delta === 0 && document.visibilityState !== 'visible') return;
    pendingSeconds = 0;

    // Cross-tab active-seconds dedup so multiple open tabs never double-count study time
    const nowMs = Date.now();
    try {
      const lastGlobalMs = Number(localStorage.getItem(HB_LAST_SENT_AT_KEY) || 0);
      if (lastGlobalMs > 0 && delta > 0) {
        const maxElapsedSec = Math.max(0, Math.ceil((nowMs - lastGlobalMs) / 1000) + 1);
        delta = Math.min(delta, maxElapsedSec);
      }
      localStorage.setItem(HB_LAST_SENT_AT_KEY, String(nowMs));
    } catch (_) {}

    hasSentInitialBeat = true;

    const ctx = getContext();
    const curSid = getActiveSessionId();
    callRpc(
      'track_visit_heartbeat_v2',
      {
        p_visitor_id: visitorId,
        p_session_id: curSid,
        p_subject: ctx.subject || 'home',
        p_seconds_delta: delta,
        p_device_type: deviceType,
        p_lecture: ctx.lectureLabel || '',
        p_section: ctx.section || 'home',
        p_item: ctx.item || '',
        p_os_family: osFamily,
        p_browser_family: browserFamily,
        p_referrer_source: referrerSource,
        p_theme_pref: ctx.theme || 'light',
        p_view_mode_pref: ctx.viewMode || 'single'
      },
      forceKeepalive
    ).catch(() => {
      pendingSeconds = Math.min(pendingSeconds + delta, 90);
    });
  }

  // Public granular event API called by app.js
  window.trackAnalyticsEvent = function (eventType, opts = {}) {
    if (!isConfigured()) return;
    if (isOwnerIgnored() || isAutomatedOrPreviewBot()) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    markInteraction();

    const ctx = getContext();
    const curSid = getActiveSessionId();
    callRpc(
      'track_analytics_event',
      {
        p_visitor_id: visitorId,
        p_session_id: curSid,
        p_event_type: eventType,
        p_subject: opts.subject || ctx.subject || 'home',
        p_lecture_num: opts.lectureNum != null ? String(opts.lectureNum) : (ctx.lectureNum || ''),
        p_lecture_label: opts.lectureLabel != null ? String(opts.lectureLabel) : (ctx.lectureLabel || ''),
        p_section: opts.section != null ? String(opts.section) : (ctx.section || ''),
        p_item_key: opts.itemKey != null ? String(opts.itemKey) : '',
        p_item_label: opts.itemLabel != null ? String(opts.itemLabel) : '',
        p_is_correct: typeof opts.isCorrect === 'boolean' ? opts.isCorrect : null,
        p_score_num: typeof opts.scoreNum === 'number' ? opts.scoreNum : null,
        p_score_total: typeof opts.scoreTotal === 'number' ? opts.scoreTotal : null
      },
      false
    ).catch(() => {});
  };

  // Dedicated Quran audio playback tracker (status, exact listening seconds, Sheikh, Surah)
  window.trackQuranListening = function (opts = {}) {
    if (!isConfigured()) return;
    if (isOwnerIgnored() || isAutomatedOrPreviewBot()) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;

    const trackId = String(opts.trackId || '').trim();
    if (!trackId) return;
    const curSid = getActiveSessionId();
    const delta = Math.max(0, Math.min(60, Math.round(Number(opts.secondsDelta || 0))));

    callRpc(
      'track_quran_listening_v1',
      {
        p_visitor_id: visitorId,
        p_session_id: curSid,
        p_track_id: trackId,
        p_reciter_id: String(opts.reciterId || ''),
        p_reciter_name: String(opts.reciterName || ''),
        p_surah_title: String(opts.surahTitle || ''),
        p_seconds_delta: delta,
        p_is_playing: Boolean(opts.isPlaying),
        p_is_new_play: Boolean(opts.isNewPlay)
      },
      Boolean(opts.keepalive)
    ).catch(() => {});
  };

  // Dedicated Timed Final Mock Exam result submission (recorded for Owner Dashboard Exams tab & Student Profile)
  window.submitMockExamResult = async function (opts = {}) {
    if (!isConfigured()) return { ok: false, error: 'NOT_CONFIGURED' };
    if (isAutomatedOrPreviewBot()) return { ok: false, error: 'BOT_SKIPPED' };
    if (isOwnerIgnored()) return { ok: true, skippedOwner: true };
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      return { ok: false, error: 'OFFLINE_PROTOCOL' };
    }
    const curSid = getActiveSessionId();
    const vp = `${window.innerWidth || 0}x${window.innerHeight || 0}`;
    try {
      const res = await callRpc(
        'submit_mock_exam_v1',
        {
          p_visitor_id: visitorId,
          p_session_id: curSid,
          p_subject: String(opts.subject || ''),
          p_exam_id: String(opts.examId || ''),
          p_exam_title: String(opts.examTitle || ''),
          p_mcq_score: Number(opts.mcqScore || 0),
          p_mcq_max: Number(opts.mcqMax || 20),
          p_problems_score: Number(opts.problemsScore || 0),
          p_problems_max: Number(opts.problemsMax || 20),
          p_code_score: Number(opts.codeScore || 0),
          p_code_max: Number(opts.codeMax || 20),
          p_answered_count: Math.max(0, Math.round(Number(opts.answeredCount || 0))),
          p_total_questions: Math.max(0, Math.round(Number(opts.totalQuestions || 0))),
          p_duration_seconds: Math.max(0, Math.round(Number(opts.durationSeconds || 0))),
          p_timed_out: Boolean(opts.timedOut),
          p_details: opts.details && typeof opts.details === 'object' ? opts.details : {},
          p_device_type: detectDeviceType(),
          p_os_family: detectOsFamily(),
          p_browser_family: detectBrowserFamily(),
          p_viewport: vp,
          p_app_version: String(window.APP_VERSION || '')
        },
        false
      );
      return res || { ok: false };
    } catch (_) {
      return { ok: false, error: 'NETWORK_ERROR' };
    }
  };

  if (isConfigured()) {
    // Wait 3.5s visible stay before recording first heartbeat (eliminates 0-second redirect/bounce ghosts)
    setTimeout(() => {
      if (document.visibilityState === 'visible') sendHeartbeat(false);
    }, 3500);
    setInterval(() => {
      if (document.visibilityState === 'visible') sendHeartbeat(false);
    }, HEARTBEAT_INTERVAL_MS);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        if (hasSentInitialBeat || pendingSeconds >= 2) sendHeartbeat(true);
      } else {
        markInteraction();
        if (hasSentInitialBeat) sendHeartbeat(false);
      }
    });

    window.addEventListener('pagehide', () => {
      if (hasSentInitialBeat || pendingSeconds >= 2) sendHeartbeat(true);
    });
  }

  let notifyDebounce = null;
  window.notifyAnalyticsSubjectChange = function () {
    markInteraction();
    if (!isConfigured() || isOwnerIgnored() || isAutomatedOrPreviewBot()) return;
    if (notifyDebounce) clearTimeout(notifyDebounce);
    notifyDebounce = setTimeout(() => sendHeartbeat(false), 260);
  };

  // =========================================================================
  // LABELS & FORMATTERS (Auto-synced with window.SUBJECT_REGISTRY for scalability)
  // =========================================================================
  const SUBJECT_LABELS = {
    home: 'الشاشة الرئيسية'
  };

  const SUBJECT_SHORT = {
    home: 'الرئيسية'
  };

  if (Array.isArray(window.SUBJECT_REGISTRY)) {
    window.SUBJECT_REGISTRY.forEach((s) => {
      if (!s || !s.id) return;
      SUBJECT_LABELS[s.id] = s.shortLabelAr || s.titleAr || s.titleEn || s.id;
      SUBJECT_SHORT[s.id] = s.shortCode || s.badge || s.titleEn || s.id;
    });
  }

  const SECTION_LABELS = {
    home: 'الرئيسية',
    hub: 'شاشة الاختيار',
    summary: 'التلخيص المنظّم',
    mcq: 'بنك الأسئلة MCQ',
    problems: 'المسائل المحلولة',
    formulas: 'ملخص القوانين',
    sheet: 'الشيت المحلول',
    midterm: 'امتحان الميدتيرم',
    finalExam: 'الامتحان الشامل (60 درجة)',
    practice: 'بنك التدريب Practice',
    mock: 'الامتحان التجريبي Mock Exam',
    pdfs: 'ملفات المحاضرات PDF'
  };

  const DEVICE_LABELS = {
    mobile: 'موبايل 📱',
    tablet: 'تابلت 📲',
    desktop: 'كمبيوتر 💻'
  };

  const OS_LABELS = {
    android: 'أندرويد (Android)',
    ios: 'آيفون / آيباد (iOS)',
    windows: 'ويندوز (Windows)',
    macos: 'ماك (macOS)',
    linux: 'لينكس (Linux)',
    other: 'أخرى'
  };

  const BROWSER_LABELS = {
    whatsapp: 'متصفح واتساب الداخلي',
    facebook: 'متصفح فيسبوك الداخلي',
    telegram: 'متصفح تيليجرام الداخلي',
    instagram: 'متصفح إنستجرام الداخلي',
    chrome: 'جوجل كروم (Chrome)',
    safari: 'سفاري (Safari)',
    samsung: 'متصفح سامسونج',
    edge: 'مايكروسوفت إيدج (Edge)',
    firefox: 'فايرفوكس (Firefox)',
    other: 'متصفح آخر'
  };

  const REFERRER_LABELS = {
    direct: 'دخول مباشر / مفضلة',
    whatsapp: 'رابط من واتساب',
    telegram: 'رابط من تيليجرام',
    facebook: 'رابط من فيسبوك',
    github: 'من GitHub',
    search: 'محرك بحث (Google)',
    other: 'رابط خارجي آخر'
  };

  const CATEGORY_LABELS = {
    bug: 'بلاغ خطأ',
    request: 'طلب محاضرة / ملف',
    suggestion: 'اقتراح تحسين',
    general: 'ملاحظة عامة'
  };

  const STATUS_LABELS = {
    new: 'جديد',
    read: 'مقروء',
    resolved: 'تم الحل'
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMinutesAr(mins) {
    const num = Number(mins || 0);
    if (num < 60) return `${num.toFixed(1)} د`;
    const hrs = Math.floor(num / 60);
    const rem = Math.round(num % 60);
    return `${hrs} س ${rem} د`;
  }

  function formatAgoAr(secs) {
    const s = Math.max(0, Number(secs || 0));
    if (s <= 8) return 'الآن';
    if (s < 60) return `منذ ${s} ث`;
    const m = Math.floor(s / 60);
    if (m < 60) return `منذ ${m} د`;
    const h = Math.floor(m / 60);
    if (h < 24) return `منذ ${h} س`;
    const d = Math.floor(h / 24);
    return `منذ ${d} ي`;
  }

  function formatDateTimeAr(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString('ar-EG', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_) {
      return String(iso);
    }
  }

  function formatHourLabel(hr) {
    const h = Number(hr) % 24;
    if (h === 0) return '12 ص';
    if (h < 12) return `${h} ص`;
    if (h === 12) return '12 م';
    return `${h - 12} م`;
  }

  // =========================================================================
  // STUDENT E2EE TWO-WAY CHAT MODAL (ECDH P-256 + AES-256-GCM + Encrypted Images)
  // =========================================================================
  const fbEl = {
    openBtn: document.getElementById('feedbackOpenBtn'),
    replyBadge: document.getElementById('feedbackReplyBadge'),
    backdrop: document.getElementById('studentFeedbackModal'),
    closeBtn: document.getElementById('fbCloseBtn'),
    tabComposeBtn: document.getElementById('fbTabComposeBtn'),
    tabRepliesBtn: document.getElementById('fbTabRepliesBtn'),
    tabRepliesBadge: document.getElementById('fbTabRepliesBadge'),
    composePanel: document.getElementById('fbComposePanel'),
    repliesPanel: document.getElementById('fbRepliesPanel'),
    refreshRepliesBtn: document.getElementById('fbRefreshRepliesBtn'),
    backupKeyBtn: document.getElementById('fbBackupKeyBtn'),
    restoreKeyBtn: document.getElementById('fbRestoreKeyBtn'),
    keyBackupStatus: document.getElementById('fbKeyBackupStatus'),
    myRepliesList: document.getElementById('fbMyRepliesList'),
    activeThreadView: document.getElementById('fbActiveThreadView'),
    backThreadsBtn: document.getElementById('fbBackThreadsBtn'),
    activeThreadTitle: document.getElementById('fbActiveThreadTitle'),
    threadRefreshBtn: document.getElementById('fbThreadRefreshBtn'),
    threadMessages: document.getElementById('fbThreadMessages'),
    threadReplyForm: document.getElementById('fbThreadReplyForm'),
    replyImageInput: document.getElementById('fbReplyImageInput'),
    replyImagePreviewWrap: document.getElementById('fbReplyImagePreviewWrap'),
    replyImagePreviewImg: document.getElementById('fbReplyImagePreviewImg'),
    replyImageClearBtn: document.getElementById('fbReplyImageClearBtn'),
    replyTextInput: document.getElementById('fbReplyTextInput'),
    replySendBtn: document.getElementById('fbReplySendBtn'),
    replyStatus: document.getElementById('fbReplyStatus'),
    contextChip: document.getElementById('fbContextChip'),
    catGroup: document.getElementById('fbCategoryGroup'),
    senderName: document.getElementById('fbSenderName'),
    message: document.getElementById('fbMessage'),
    imageInput: document.getElementById('fbImageInput'),
    imagePreviewWrap: document.getElementById('fbImagePreviewWrap'),
    imagePreviewImg: document.getElementById('fbImagePreviewImg'),
    imageClearBtn: document.getElementById('fbImageClearBtn'),
    status: document.getElementById('fbStatus'),
    submitBtn: document.getElementById('fbSubmitBtn'),
    form: document.getElementById('fbForm')
  };

  const lightboxEl = {
    backdrop: document.getElementById('chatImageLightbox'),
    img: document.getElementById('chatLightboxImg'),
    download: document.getElementById('chatLightboxDownload'),
    close: document.getElementById('chatLightboxClose')
  };

  let fbCategory = 'bug';
  let activeFbModalTab = 'compose';
  let myChatThreads = [];
  let myUnreadReplyCount = 0;
  let lastReplyCheckAt = 0;
  let shownReplyToastKey = '';
  let activeStudentThreadId = null;
  const IS_EMBEDDED_FRAME = (() => {
    try { return window.top !== window.self; } catch (_) { return true; }
  })();

  function totalUnreadReplyCount() {
    return Number(myUnreadReplyCount || 0);
  }
  let studentPinnedListView = false;
  let studentPollTimer = null;
  let lastKnownChatSig = '';
  let lastNotifiedMsgId = '';
  let liveUnreadBusy = false;
  const baseDocumentTitle = document.title || 'منصة المراجعة والأسئلة التفاعلية';
  let pendingComposeImage = null;
  let pendingReplyImage = null;
  const studentImageUrlCache = new Map();
  let currentLightboxUrl = null;
  let studentVaultState = { publicIdentity: null, runtimeHandles: null, threads: [], pinnedAdminKeys: {} };
  let studentVaultLoaded = false;
  let cachedAdminKeysMeta = null;

  const fbFingerprintEl = document.getElementById('fbSafetyFingerprint');
  const fbSameChatHintEl = document.getElementById('fbSameChatHint');
  const fbEnableNotifyBtn = document.getElementById('fbEnableNotifyBtn');

  function syncNotifyBtnUI() {
    if (!fbEnableNotifyBtn) return;
    if (!('Notification' in window) || Notification.permission !== 'default') {
      fbEnableNotifyBtn.classList.add('hidden');
      return;
    }
    fbEnableNotifyBtn.classList.remove('hidden');
  }

  if (fbEnableNotifyBtn) {
    fbEnableNotifyBtn.addEventListener('click', () => {
      if (!('Notification' in window)) return;
      Notification.requestPermission().then(() => {
        syncNotifyBtnUI();
        if (Notification.permission === 'granted') {
          setStatus(fbEl.keyBackupStatus, '✓ تم تفعيل تنبيهات المتصفح! سيصلك إشعار فوري عند وصول أي رد جديد.', true);
        }
      }).catch(() => {});
    });
  }

  function playReplyChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(784, now);
      osc.frequency.setValueAtTime(1046.5, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.29);
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 400);
    } catch (_) {}
  }

  function triggerNativeBrowserNotification(senderLabel, previewText, threadId) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const n = new Notification(`💬 ${senderLabel}`, {
        body: previewText || 'وصلك رد جديد في الشات المشفّر',
        tag: `mnu-chat-${threadId || 'reply'}`,
        renotify: true
      });
      n.onclick = () => {
        try { window.focus(); } catch (_) {}
        if (threadId) {
          studentPinnedListView = false;
          activeStudentThreadId = threadId;
        }
        openFeedbackModal('replies');
        n.close();
      };
    } catch (_) {}
  }

  function updateSameChatHintUI() {
    if (!fbSameChatHintEl) return;
    const hasExisting = loadStudentCreds().length > 0 || myChatThreads.length > 0;
    fbSameChatHintEl.classList.toggle('hidden', !hasExisting);
  }

  function getOrderedExistingCreds() {
    const creds = loadStudentCreds();
    if (!creds.length) return [];
    if (!myChatThreads.length) return creds.slice();
    const byId = new Map(creds.map((c) => [c.thread_id, c]));
    const ordered = [];
    // Prefer threads confirmed alive on server, ordered by latest activity
    myChatThreads.forEach((t) => {
      if (byId.has(t.id)) {
        ordered.push(byId.get(t.id));
        byId.delete(t.id);
      }
    });
    // Include any remaining local creds (e.g. before first server sync)
    byId.forEach((c) => ordered.push(c));
    return ordered;
  }

  function cryptoApi() {
    return window.MNU_CHAT_CRYPTO || null;
  }

  function openChatLightbox(blobUrl, mime) {
    if (!lightboxEl.backdrop || !lightboxEl.img || !blobUrl) return;
    currentLightboxUrl = blobUrl;
    lightboxEl.img.src = blobUrl;
    if (lightboxEl.download) {
      lightboxEl.download.href = blobUrl;
      const ext = mime === 'image/webp' ? 'webp' : mime === 'image/png' ? 'png' : 'jpg';
      lightboxEl.download.download = `mnu-encrypted-chat.${ext}`;
    }
    lightboxEl.backdrop.classList.remove('hidden');
  }

  function closeChatLightbox() {
    if (lightboxEl.backdrop) lightboxEl.backdrop.classList.add('hidden');
    if (lightboxEl.img) lightboxEl.img.removeAttribute('src');
    currentLightboxUrl = null;
  }

  if (lightboxEl.close) lightboxEl.close.addEventListener('click', closeChatLightbox);
  if (lightboxEl.backdrop) {
    lightboxEl.backdrop.addEventListener('click', (e) => {
      if (e.target === lightboxEl.backdrop) closeChatLightbox();
    });
  }

  function revokeStudentImageUrls() {
    studentImageUrlCache.forEach((url) => {
      try { URL.revokeObjectURL(url); } catch (_) {}
    });
    studentImageUrlCache.clear();
  }

  async function ensureStudentVaultLoaded() {
    if (studentVaultLoaded) return studentVaultState;
    const C = cryptoApi();
    if (!C) return studentVaultState;
    studentVaultState = await C.loadStudentRuntimeVault();
    studentVaultLoaded = true;
    return studentVaultState;
  }

  function loadStudentCreds() {
    return Array.isArray(studentVaultState.threads) ? studentVaultState.threads : [];
  }

  async function saveStudentCreds(list) {
    const C = cryptoApi();
    studentVaultState.threads = (list || []).slice(0, 25);
    if (C) await C.saveStudentVaultMetadata({ threads: studentVaultState.threads });
  }

  function findThreadToken(threadId) {
    const entry = loadStudentCreds().find((x) => x.thread_id === threadId);
    return entry ? entry.token : '';
  }

  async function getOrCreateStudentIdentity() {
    const C = cryptoApi();
    if (!C) throw new Error('CRYPTO_MISSING');
    await ensureStudentVaultLoaded();
    if (
      studentVaultState.publicIdentity &&
      studentVaultState.publicIdentity.signPublicKeyJwk &&
      studentVaultState.runtimeHandles &&
      studentVaultState.runtimeHandles.signKey
    ) {
      return studentVaultState;
    }
    studentVaultState = await C.ensureStudentIdentityInVault();
    studentVaultLoaded = true;
    return studentVaultState;
  }

  async function verifyAndPinAdminKeys(admins) {
    const C = cryptoApi();
    if (!C || !Array.isArray(admins) || !admins.length) return { changed: false };
    await ensureStudentVaultLoaded();
    const pinned = { ...(studentVaultState.pinnedAdminKeys || {}) };
    let dirty = false;
    let changed = false;
    for (const a of admins) {
      if (!a || !a.id || !a.public_key_jwk) continue;
      const fp = await C.computeSafetyFingerprint(a.public_key_jwk, a.sign_public_key_jwk);
      if (!fp) continue;
      if (!pinned[a.id]) {
        pinned[a.id] = fp;
        dirty = true;
      } else if (pinned[a.id] !== fp) {
        changed = true;
      }
    }
    if (dirty) {
      studentVaultState.pinnedAdminKeys = pinned;
      await C.saveStudentVaultMetadata({ pinnedAdminKeys: pinned });
    }
    return { changed };
  }

  async function refreshOwnerSafetyFingerprint() {
    const C = cryptoApi();
    if (!C || !fbFingerprintEl || !isConfigured()) return;
    try {
      const keysRes = await callRpc('chat_get_active_admin_keys', {}, false);
      const admins = keysRes && Array.isArray(keysRes.admins) ? keysRes.admins : [];
      cachedAdminKeysMeta = admins;
      const primary = admins[0];
      if (primary && primary.public_key_jwk) {
        const pinCheck = await verifyAndPinAdminKeys(admins);
        const fp = await C.computeSafetyFingerprint(primary.public_key_jwk, primary.sign_public_key_jwk);
        const grade = Number(primary.crypto_version || 1) >= 2 ? 'P-384 + ECDSA' : 'P-256';
        if (pinCheck.changed) {
          fbFingerprintEl.textContent = `⚠️ تنبيه أمني: تغيّر مفتاح تشفير الإدارة! البصمة الجديدة (${grade}): ${fp}`;
          fbFingerprintEl.classList.add('is-forged');
        } else {
          fbFingerprintEl.textContent = `🔑 بصمة أمان الإدارة الموثّقة (${grade}): ${fp}`;
          fbFingerprintEl.classList.remove('is-forged');
        }
        fbFingerprintEl.classList.remove('hidden');
      } else {
        fbFingerprintEl.classList.add('hidden');
      }
    } catch (_) {}
  }

  function updateReplyBadgesUI() {
    const cnt = totalUnreadReplyCount();
    if (fbEl.replyBadge) {
      fbEl.replyBadge.textContent = String(cnt);
      fbEl.replyBadge.classList.toggle('hidden', cnt <= 0);
    }
    if (fbEl.openBtn) {
      fbEl.openBtn.classList.toggle('has-unread-reply', cnt > 0);
    }
    if (fbEl.tabRepliesBadge) {
      fbEl.tabRepliesBadge.textContent = String(cnt);
      fbEl.tabRepliesBadge.classList.toggle('hidden', cnt <= 0);
    }
    try {
      document.title = cnt > 0 ? `(${cnt}) ${baseDocumentTitle}` : baseDocumentTitle;
    } catch (_) {}
  }

  function dismissLiveReplyCard() {
    const existing = document.getElementById('fbReplyToast');
    if (existing) existing.remove();
  }

  async function findLatestIncomingAdminReply() {
    let best = null;
    for (const t of myChatThreads) {
      const msgs = Array.isArray(t.messages) ? t.messages : [];
      for (let i = msgs.length - 1; i >= 0; i--) {
        const m = msgs[i];
        if (m.sender_role !== 'student') {
          const ts = new Date(m.created_at || 0).getTime();
          if (!best || ts > best.ts) {
            best = { thread: t, msg: m, ts };
          }
          break;
        }
      }
    }
    if (!best) return null;
    let preview = '';
    const C = cryptoApi();
    await ensureStudentVaultLoaded();
    const handles = studentVaultState.runtimeHandles;
    if (C && handles && handles.encKey) {
      try {
        const dec = await C.decryptAndVerifyMessage({
          msg: best.msg,
          keyId: 'student',
          myPrivateHandle: handles,
          threadTokenHash: best.thread.thread_token_hash || '',
          senderSignPubJwk: best.msg.sender_sign_pub_key_jwk || null
        });
        if (dec.ok) {
          preview = dec.text ? dec.text.trim() : (best.msg.has_image ? '📷 أرسل لك صورة مشفّرة' : '');
        }
      } catch (_) {}
    }
    const senderLabel = best.msg.sender_role === 'owner' ? 'صاحب المنصة' : 'مشرف المنصة';
    return {
      threadId: best.thread.id,
      msgId: best.msg.id,
      senderLabel,
      preview: preview || (best.msg.has_image ? '📷 صورة مشفّرة جديدة' : 'رسالة جديدة مشفّرة')
    };
  }

  function showReplyNotificationToast(cnt, incoming) {
    if (cnt <= 0) return;
    const latestKey = incoming && incoming.msgId ? `${incoming.msgId}:${cnt}` : String(cnt);
    if (shownReplyToastKey === latestKey) return;
    shownReplyToastKey = latestKey;
    dismissLiveReplyCard();

    const senderLabel = (incoming && incoming.senderLabel) || 'صاحب المنصة';
    const preview = (incoming && incoming.preview) || 'وصلك رد جديد مشفّر في الشات';
    const shortPreview = preview.length > 150 ? `${preview.slice(0, 150)}...` : preview;
    const targetThreadId = incoming && incoming.threadId ? incoming.threadId : null;

    const card = document.createElement('aside');
    card.id = 'fbReplyToast';
    card.className = 'fb-live-notify-card';
    card.setAttribute('role', 'status');
    card.setAttribute('aria-live', 'polite');

    const head = document.createElement('div');
    head.className = 'fb-live-notify-head';
    const titleWrap = document.createElement('div');
    titleWrap.className = 'fb-live-notify-title';
    const dot = document.createElement('span');
    dot.className = 'fb-live-notify-dot';
    const strong = document.createElement('strong');
    strong.textContent = `💬 رسالة جديدة من ${senderLabel}`;
    const pill = document.createElement('span');
    pill.className = 'fb-live-notify-pill';
    pill.textContent = cnt === 1 ? '1 جديد' : `${cnt} جديد`;
    titleWrap.appendChild(dot);
    titleWrap.appendChild(strong);
    titleWrap.appendChild(pill);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'fb-live-notify-close';
    closeBtn.setAttribute('aria-label', 'إغلاق الإشعار');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      card.remove();
    });
    head.appendChild(titleWrap);
    head.appendChild(closeBtn);

    const body = document.createElement('p');
    body.className = 'fb-live-notify-body';
    body.textContent = shortPreview;

    const foot = document.createElement('div');
    foot.className = 'fb-live-notify-foot';
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn-sm btn-primary fb-live-notify-cta';
    openBtn.textContent = '💬 افتح الشات ورد الآن ←';
    const openNow = () => {
      card.remove();
      if (targetThreadId) {
        studentPinnedListView = false;
        activeStudentThreadId = targetThreadId;
      }
      openFeedbackModal('replies');
    };
    openBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openNow();
    });
    foot.appendChild(openBtn);

    card.addEventListener('click', openNow);
    card.appendChild(head);
    card.appendChild(body);
    card.appendChild(foot);
    document.body.appendChild(card);

    playReplyChime();
    triggerNativeBrowserNotification(senderLabel, shortPreview, targetThreadId);

    setTimeout(() => {
      if (!document.body.contains(card)) return;
      card.classList.add('is-hiding');
      setTimeout(() => { if (document.body.contains(card)) card.remove(); }, 350);
    }, 18000);
  }

  async function decryptThreadMessagesForStudent(thread) {
    const C = cryptoApi();
    await ensureStudentVaultLoaded();
    const handles = studentVaultState.runtimeHandles;
    if (!C || !handles || !handles.encKey) return [];
    const msgs = Array.isArray(thread.messages) ? thread.messages : [];
    const decrypted = [];
    for (const m of msgs) {
      try {
        const res = await C.decryptAndVerifyMessage({
          msg: m,
          keyId: 'student',
          myPrivateHandle: handles,
          threadTokenHash: thread.thread_token_hash || '',
          senderSignPubJwk: m.sender_sign_pub_key_jwk || null
        });
        decrypted.push({
          ...m,
          text: res.ok ? res.text : 'تعذر فك التشفير',
          cekKey: res.cekKey || null,
          decryptOk: res.ok,
          sigStatus: res.sigStatus || 'unverified',
          isV2: Boolean(res.isV2)
        });
      } catch (_) {
        decrypted.push({
          ...m,
          text: 'تعذر فك التشفير (مفتاح غير مطابق أو بيانات تالفة)',
          cekKey: null,
          decryptOk: false,
          sigStatus: 'forged',
          isV2: false
        });
      }
    }
    return decrypted;
  }

  function formatStatusBadge(st) {
    if (st === 'resolved') return 'تم الحل';
    if (st === 'closed') return 'مغلقة';
    return 'نشطة';
  }

  async function renderMyFeedbackReplies() {
    if (!fbEl.myRepliesList) return;
    updateSameChatHintUI();
    if (!activeStudentThreadId && !studentPinnedListView && myChatThreads.length === 1) {
      activeStudentThreadId = myChatThreads[0].id;
    }
    if (activeStudentThreadId) {
      const target = myChatThreads.find((t) => t.id === activeStudentThreadId);
      if (target) {
        fbEl.myRepliesList.classList.add('hidden');
        if (fbEl.activeThreadView) fbEl.activeThreadView.classList.remove('hidden');
        await renderActiveStudentThread(target);
        return;
      }
      activeStudentThreadId = null;
    }

    if (fbEl.activeThreadView) fbEl.activeThreadView.classList.add('hidden');
    fbEl.myRepliesList.classList.remove('hidden');

    if (!myChatThreads.length) {
      fbEl.myRepliesList.innerHTML =
        '<div class="owner-empty">لا توجد محادثات مشفّرة محفوظة على هذا الجهاز بعد. ابدأ محادثة جديدة من التبويب الأول، أو استخدم زر «استعادة» إذا كنت تملك نسخة احتياطية مشفّرة لمفتاحك.</div>';
      return;
    }

    const cards = [];
    for (const t of myChatThreads) {
      const cat = CATEGORY_LABELS[t.category] || t.category;
      const subj = SUBJECT_SHORT[t.subject] || t.subject || '';
      const ctxStr = [subj, t.lecture_label].filter(Boolean).join(' · ');
      const msgs = await decryptThreadMessagesForStudent(t);
      const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
      const preview = lastMsg
        ? (lastMsg.text || (lastMsg.has_image ? '📷 صورة مشفّرة' : ''))
        : 'محادثة مشفّرة';
      const unread = Number(t.unread_for_student || 0);
      cards.push(`
        <button type="button" class="student-fb-item chat-thread-card ${unread > 0 ? 'is-unread-reply' : ''}" data-open-thread-id="${escapeHtml(t.id)}">
          <div class="student-fb-item-top">
            <div class="owner-fb-meta-left">
              <span class="owner-fb-cat cat-${escapeHtml(t.category)}">${escapeHtml(cat)}</span>
              <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(t.last_message_at || t.created_at))}</span>
            </div>
            <span class="owner-live-chip ${unread > 0 ? 'is-live' : ''}">${unread > 0 ? `🔔 ${unread} جديد` : escapeHtml(formatStatusBadge(t.status))}</span>
          </div>
          <p class="student-fb-msg chat-thread-preview">${escapeHtml(preview.slice(0, 120))}${preview.length > 120 ? '...' : ''}</p>
          <div class="chat-thread-card-foot">
            <span class="owner-row-meta">${escapeHtml(ctxStr || 'الرئيسية')} · ${msgs.length} رسالة</span>
            <span class="chat-open-cta">افتح الشات ←</span>
          </div>
        </button>
      `);
    }

    fbEl.myRepliesList.innerHTML = cards.join('');
  }

  async function hydrateStudentImage(imgWrap, thread, msg) {
    const C = cryptoApi();
    const token = findThreadToken(thread.id);
    if (!C || !token || !msg.cekKey || !msg.image_ready || !msg.image_iv_b64) return;
    const cached = studentImageUrlCache.get(msg.id);
    if (cached) {
      const img = document.createElement('img');
      img.src = cached;
      img.alt = 'صورة مشفّرة';
      img.className = 'chat-bubble-img';
      img.addEventListener('click', () => openChatLightbox(cached, 'image/jpeg'));
      imgWrap.innerHTML = '';
      imgWrap.appendChild(img);
      return;
    }
    try {
      const cipherBytes = await C.downloadEncryptedImage({
        supabaseUrl: baseUrl(),
        apiKey: apiKey(),
        threadId: thread.id,
        messageId: msg.id,
        threadToken: token
      });
      const plainBytes = await C.decryptVerifiedImageBytes({
        cipherBytes,
        cekKey: msg.cekKey,
        imageIvB64: msg.image_iv_b64,
        threadTokenHash: thread.thread_token_hash || '',
        senderRole: msg.sender_role,
        expectedSha384B64: msg.image_sha384_b64 || '',
        isV2: msg.isV2
      });
      const mime = C.detectImageMime(plainBytes);
      if (!mime) throw new Error('INVALID_IMAGE_MAGIC');
      const blobUrl = URL.createObjectURL(new Blob([plainBytes], { type: mime }));
      studentImageUrlCache.set(msg.id, blobUrl);
      const img = document.createElement('img');
      img.src = blobUrl;
      img.alt = 'صورة مشفّرة';
      img.className = 'chat-bubble-img';
      img.addEventListener('click', () => openChatLightbox(blobUrl, mime));
      imgWrap.innerHTML = '';
      imgWrap.appendChild(img);
    } catch (err) {
      const code = String(err && err.message || '');
      const isTamper = code === 'IMAGE_HASH_MISMATCH' || code === 'INVALID_IMAGE_MAGIC';
      imgWrap.innerHTML = isTamper
        ? '<span class="chat-sig-badge is-forged">⚠️ تحذير: تم رفض الصورة لاختلاف بصمتها الرقمية أو نوعها!</span>'
        : '<span class="owner-row-meta">تعذر تحميل الصورة المشفّرة</span>';
    }
  }

  async function renderActiveStudentThread(thread) {
    if (!fbEl.threadMessages) return;
    if (fbEl.activeThreadTitle) {
      const cat = CATEGORY_LABELS[thread.category] || 'محادثة';
      fbEl.activeThreadTitle.textContent = `🔒 ${cat} · ${formatStatusBadge(thread.status)}`;
    }
    const msgs = await decryptThreadMessagesForStudent(thread);
    const shouldStickBottom = fbEl.threadMessages.scrollHeight - fbEl.threadMessages.scrollTop - fbEl.threadMessages.clientHeight < 120;
    fbEl.threadMessages.innerHTML = '';
    for (const m of msgs) {
      const isMe = m.sender_role === 'student';
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${isMe ? 'is-me' : 'is-other'}`;
      const head = document.createElement('div');
      head.className = 'chat-bubble-head';
      head.textContent = isMe ? 'أنت' : (m.sender_role === 'owner' ? 'صاحب المنصة' : 'مشرف المنصة');
      if (m.sigStatus === 'verified') {
        const badge = document.createElement('span');
        badge.className = 'chat-sig-badge is-verified';
        badge.textContent = '✓ موقّع رقمياً';
        head.appendChild(badge);
      } else if (m.sigStatus === 'forged') {
        const badge = document.createElement('span');
        badge.className = 'chat-sig-badge is-forged';
        badge.textContent = '⚠️ فشل التحقق من التوقيع!';
        head.appendChild(badge);
      }
      bubble.appendChild(head);

      if (m.has_image) {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'chat-bubble-img-wrap';
        imgWrap.innerHTML = m.image_ready
          ? '<span class="owner-row-meta">جاري فك تشفير الصورة والتحقق من بصمتها...</span>'
          : '<span class="owner-row-meta">جاري رفع الصورة...</span>';
        bubble.appendChild(imgWrap);
        if (m.image_ready && m.decryptOk) hydrateStudentImage(imgWrap, thread, m);
      }
      if (m.text) {
        const p = document.createElement('p');
        p.className = 'chat-bubble-text';
        p.textContent = m.text;
        bubble.appendChild(p);
      }
      const foot = document.createElement('div');
      foot.className = 'chat-bubble-foot';
      foot.textContent = `${formatDateTimeAr(m.created_at)}${isMe && m.seen_at ? ' · ✓✓ شوهدت' : ''}`;
      bubble.appendChild(foot);
      fbEl.threadMessages.appendChild(bubble);
    }
    if (shouldStickBottom || fbEl.threadMessages.dataset.lastTid !== thread.id) {
      fbEl.threadMessages.dataset.lastTid = thread.id;
      fbEl.threadMessages.scrollTop = fbEl.threadMessages.scrollHeight;
    }

    const hasUnseenAdminMsgs = msgs.some((m) => m.sender_role !== 'student' && !m.seen_at);
    if (Number(thread.unread_for_student || 0) > 0 || hasUnseenAdminMsgs) {
      const token = findThreadToken(thread.id);
      if (token) {
        callRpc('chat_mark_student_seen_v1', { p_thread_id: thread.id, p_thread_token: token }, false)
          .then(() => {
            const nowIso = new Date().toISOString();
            thread.unread_for_student = 0;
            (thread.messages || []).forEach((m) => {
              if (m.sender_role !== 'student' && !m.seen_at) m.seen_at = nowIso;
            });
            myUnreadReplyCount = myChatThreads.reduce((a, t) => a + Number(t.unread_for_student || 0), 0);
            updateReplyBadgesUI();
            if (totalUnreadReplyCount() === 0) dismissLiveReplyCard();
          })
          .catch(() => {});
      }
    }
  }

  async function loadMyFeedbackReplies(showToastIfUnread, forceNow) {
    if (!isConfigured()) return;
    await ensureStudentVaultLoaded();
    const creds = loadStudentCreds();
    if (!creds.length) {
      myChatThreads = [];
      myUnreadReplyCount = 0;
      updateReplyBadgesUI();
      if (fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden')) renderMyFeedbackReplies();
      return;
    }
    const now = Date.now();
    if (!forceNow && now - lastReplyCheckAt < 2500) return;
    lastReplyCheckAt = now;
    try {
      const res = await callRpc(
        'chat_get_student_threads_v1',
        { p_credentials: creds.map((c) => ({ thread_id: c.thread_id, token: c.token })) },
        false
      );
      if (!res || !res.ok) return;
      myChatThreads = Array.isArray(res.threads) ? res.threads : [];
      myUnreadReplyCount = Number(res.unread_count || 0);
      updateReplyBadgesUI();
      updateSameChatHintUI();
      const incoming = await findLatestIncomingAdminReply();
      const modalOpen = fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden');
      const viewingIncomingThread = Boolean(
        modalOpen &&
        activeFbModalTab === 'replies' &&
        incoming &&
        (activeStudentThreadId === incoming.threadId || (!activeStudentThreadId && !studentPinnedListView && myChatThreads.length === 1))
      );

      if (modalOpen && activeFbModalTab === 'replies') {
        await renderMyFeedbackReplies();
        if (viewingIncomingThread && incoming && incoming.msgId !== lastNotifiedMsgId) {
          if (lastNotifiedMsgId) playReplyChime();
          lastNotifiedMsgId = incoming.msgId;
        }
      }

      if (!viewingIncomingThread && showToastIfUnread && myUnreadReplyCount > 0) {
        if (!incoming || incoming.msgId !== lastNotifiedMsgId) {
          if (incoming) lastNotifiedMsgId = incoming.msgId;
          showReplyNotificationToast(myUnreadReplyCount, incoming);
        }
      }
    } catch (_) {}
  }

  async function pollStudentChatLightweight(forceFullIfChanged) {
    if (!isConfigured() || liveUnreadBusy) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    liveUnreadBusy = true;
    try {
      await ensureStudentVaultLoaded();
      const creds = loadStudentCreds();
      if (!creds.length) return;
      const res = await callRpc(
        'chat_check_student_unread_v1',
        { p_credentials: creds.map((c) => ({ thread_id: c.thread_id, token: c.token })) },
        false
      );
      if (!res || !res.ok) return;
      const unread = Number(res.unread_count || 0);
      const sig = `${unread}|${res.latest_msg_id || ''}|${res.latest_seen_at || ''}`;
      if (unread !== myUnreadReplyCount) {
        myUnreadReplyCount = unread;
        updateReplyBadgesUI();
      }
      const hasFreshUnreadMsg = unread > 0 && res.latest_msg_id && res.latest_msg_id !== lastNotifiedMsgId;
      if (sig !== lastKnownChatSig || hasFreshUnreadMsg) {
        lastKnownChatSig = sig;
        if (forceFullIfChanged || hasFreshUnreadMsg) {
          await loadMyFeedbackReplies(true, true);
        }
      }
    } catch (_) {
    } finally {
      liveUnreadBusy = false;
    }
  }

  function startStudentChatPoll() {
    stopStudentChatPoll();
    studentPollTimer = setInterval(() => {
      if (fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden')) {
        pollStudentChatLightweight(true);
      }
    }, 3000);
  }

  function stopStudentChatPoll() {
    if (studentPollTimer) {
      clearInterval(studentPollTimer);
      studentPollTimer = null;
    }
  }

  function setStatus(elNode, msg, isOk) {
    if (!elNode) return;
    if (!msg) {
      elNode.textContent = '';
      elNode.className = 'hidden';
      return;
    }
    elNode.textContent = msg;
    elNode.className = isOk ? 'owner-pin-success' : 'owner-pin-error';
  }

  function switchFbModalTab(tab) {
    activeFbModalTab = tab === 'replies' ? 'replies' : 'compose';
    const isReplies = activeFbModalTab === 'replies';
    if (fbEl.tabComposeBtn) {
      fbEl.tabComposeBtn.classList.toggle('active', !isReplies);
      fbEl.tabComposeBtn.setAttribute('aria-selected', String(!isReplies));
    }
    if (fbEl.tabRepliesBtn) {
      fbEl.tabRepliesBtn.classList.toggle('active', isReplies);
      fbEl.tabRepliesBtn.setAttribute('aria-selected', String(isReplies));
    }
    if (fbEl.composePanel) fbEl.composePanel.classList.toggle('hidden', isReplies);
    if (fbEl.repliesPanel) fbEl.repliesPanel.classList.toggle('hidden', !isReplies);

    if (isReplies) {
      if (!activeStudentThreadId) studentPinnedListView = false;
      syncNotifyBtnUI();
      renderMyFeedbackReplies();
      loadMyFeedbackReplies(false, true);
    } else {
      activeStudentThreadId = null;
      ensureStudentVaultLoaded().then(updateSameChatHintUI).catch(() => {});
      if (fbEl.message) setTimeout(() => fbEl.message.focus(), 50);
    }
    if (fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden')) {
      startStudentChatPoll();
    }
  }

  function getBaseHistorySnapshot() {
    if (typeof window.getNavHistorySnapshot === 'function') {
      const snap = window.getNavHistorySnapshot();
      if (snap && typeof snap === 'object') return snap;
    }
    const curr = window.history.state;
    if (curr && typeof curr === 'object') {
      const copy = { ...curr };
      delete copy.mnuOverlay;
      return copy;
    }
    return { mnuAppNav: true, subjectId: null, mode: null, lectureIndex: 0, activeTab: 'mcq', pdfIndex: null };
  }

  function clearPendingImage(kind) {
    if (kind === 'compose') {
      pendingComposeImage = null;
      if (fbEl.imageInput) fbEl.imageInput.value = '';
      if (fbEl.imagePreviewWrap) fbEl.imagePreviewWrap.classList.add('hidden');
      if (fbEl.imagePreviewImg && fbEl.imagePreviewImg.dataset.objUrl) {
        try { URL.revokeObjectURL(fbEl.imagePreviewImg.dataset.objUrl); } catch (_) {}
        delete fbEl.imagePreviewImg.dataset.objUrl;
        fbEl.imagePreviewImg.removeAttribute('src');
      }
    } else {
      pendingReplyImage = null;
      if (fbEl.replyImageInput) fbEl.replyImageInput.value = '';
      if (fbEl.replyImagePreviewWrap) fbEl.replyImagePreviewWrap.classList.add('hidden');
      if (fbEl.replyImagePreviewImg && fbEl.replyImagePreviewImg.dataset.objUrl) {
        try { URL.revokeObjectURL(fbEl.replyImagePreviewImg.dataset.objUrl); } catch (_) {}
        delete fbEl.replyImagePreviewImg.dataset.objUrl;
        fbEl.replyImagePreviewImg.removeAttribute('src');
      }
    }
  }

  async function handlePickStudentImage(file, kind) {
    const C = cryptoApi();
    if (!C || !file) return;
    const statusTarget = kind === 'compose' ? fbEl.status : fbEl.replyStatus;
    try {
      setStatus(statusTarget, 'جاري ضغط الصورة ومسح بياناتها...', true);
      const clean = await C.prepareSanitizedImage(file);
      clearPendingImage(kind);
      const objUrl = URL.createObjectURL(new Blob([clean.bytes], { type: clean.mime }));
      if (kind === 'compose') {
        pendingComposeImage = clean;
        if (fbEl.imagePreviewImg) {
          fbEl.imagePreviewImg.src = objUrl;
          fbEl.imagePreviewImg.dataset.objUrl = objUrl;
        }
        if (fbEl.imagePreviewWrap) fbEl.imagePreviewWrap.classList.remove('hidden');
      } else {
        pendingReplyImage = clean;
        if (fbEl.replyImagePreviewImg) {
          fbEl.replyImagePreviewImg.src = objUrl;
          fbEl.replyImagePreviewImg.dataset.objUrl = objUrl;
        }
        if (fbEl.replyImagePreviewWrap) fbEl.replyImagePreviewWrap.classList.remove('hidden');
      }
      setStatus(statusTarget, `✓ تم تجهيز الصورة للتشفير (${Math.round(clean.sizeBytes / 1024)} KB).`, true);
    } catch (err) {
      const m = String(err && err.message ? err.message : '');
      if (m === 'UNSUPPORTED_IMAGE_TYPE') setStatus(statusTarget, 'اختر صورة صالحة (JPG / PNG / WebP).', false);
      else if (m === 'SOURCE_IMAGE_TOO_LARGE' || m === 'IMAGE_TOO_LARGE') setStatus(statusTarget, 'الصورة كبيرة جداً. جرّب صورة أصغر.', false);
      else setStatus(statusTarget, 'تعذر قراءة الصورة المختارة.', false);
    }
  }

  function closeFeedbackModal(fromPopState) {
    const wasOpen = fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden');
    stopStudentChatPoll();
    closeChatLightbox();
    if (fbEl.backdrop) fbEl.backdrop.classList.add('hidden');
    revokeStudentImageUrls();
    if (wasOpen && fromPopState !== true && window.history.state && window.history.state.mnuOverlay === 'feedback') {
      try { window.history.back(); } catch (_) {}
    }
  }

  function openFeedbackModal(preferredTab) {
    if (IS_EMBEDDED_FRAME) {
      alert('لأمان تشفيرك، لا يمكن فتح الشات من داخل إطار خارجي. افتح رابط المنصة مباشرة.');
      return;
    }
    if (!fbEl.backdrop) return;
    if (window.__MNU_OWNER_DASHBOARD__ && window.__MNU_OWNER_DASHBOARD__.isOpen()) return;
    const wasOpen = !fbEl.backdrop.classList.contains('hidden');
    const ctx = getContext();
    const subjName = SUBJECT_LABELS[ctx.subject] || ctx.subject;
    const secName = SECTION_LABELS[ctx.section] || '';
    const pieces = [subjName];
    if (ctx.lectureLabel && ctx.lectureLabel !== subjName) pieces.push(ctx.lectureLabel);
    if (secName && ctx.section !== 'home' && ctx.section !== 'hub') pieces.push(secName);
    if (ctx.item) pieces.push(ctx.item);
    if (fbEl.contextChip) fbEl.contextChip.textContent = `مكانك الحالي: ${pieces.join(' · ')}`;
    setStatus(fbEl.status, '', true);
    setStatus(fbEl.replyStatus, '', true);
    setStatus(fbEl.keyBackupStatus, '', true);
    fbEl.backdrop.classList.remove('hidden');
    if (!wasOpen && typeof window.trackAnalyticsEvent === 'function') {
      window.trackAnalyticsEvent('chat_open', {
        subject: ctx.subject || 'home',
        lectureLabel: ctx.lectureLabel || '',
        section: ctx.section || 'home',
        itemKey: 'e2ee-chat',
        itemLabel: 'فتح الشات المشفّر / البلاغات'
      });
    }
    refreshOwnerSafetyFingerprint();
    const startTab = preferredTab === 'replies' || (!preferredTab && totalUnreadReplyCount() > 0) ? 'replies' : 'compose';
    switchFbModalTab(startTab);
    if (startTab === 'compose') loadMyFeedbackReplies(false, true);
    if (!wasOpen) {
      try {
        const keepHash = window.location.hash && window.location.hash !== '#owner-stats' ? window.location.hash : '';
        const cleanUrl = window.location.pathname + window.location.search + keepHash;
        const currOverlay = window.history.state && window.history.state.mnuOverlay;
        const overlayState = { ...getBaseHistorySnapshot(), mnuOverlay: 'feedback' };
        if (currOverlay === 'sidebar') window.history.replaceState(overlayState, '', cleanUrl);
        else if (currOverlay !== 'feedback') window.history.pushState(overlayState, '', cleanUrl);
      } catch (_) {}
    }
  }

  if (fbEl.openBtn) fbEl.openBtn.addEventListener('click', () => openFeedbackModal());
  document.querySelectorAll('[data-open-feedback]').forEach((btn) => {
    btn.addEventListener('click', () => openFeedbackModal());
  });
  if (fbEl.tabComposeBtn) fbEl.tabComposeBtn.addEventListener('click', () => switchFbModalTab('compose'));
  if (fbEl.tabRepliesBtn) fbEl.tabRepliesBtn.addEventListener('click', () => switchFbModalTab('replies'));
  if (fbEl.refreshRepliesBtn) fbEl.refreshRepliesBtn.addEventListener('click', () => loadMyFeedbackReplies(false, true));
  if (fbEl.threadRefreshBtn) fbEl.threadRefreshBtn.addEventListener('click', () => loadMyFeedbackReplies(false, true));
  if (fbEl.backThreadsBtn) {
    fbEl.backThreadsBtn.addEventListener('click', () => {
      studentPinnedListView = true;
      activeStudentThreadId = null;
      clearPendingImage('reply');
      renderMyFeedbackReplies();
    });
  }
  if (fbEl.myRepliesList) {
    fbEl.myRepliesList.addEventListener('click', (e) => {
      if (e.target.closest('[data-continue-in-e2ee]')) {
        switchFbModalTab('compose');
        return;
      }
      const card = e.target.closest('[data-open-thread-id]');
      if (!card) return;
      studentPinnedListView = false;
      activeStudentThreadId = card.dataset.openThreadId;
      renderMyFeedbackReplies();
    });
  }
  if (fbEl.backupKeyBtn) {
    fbEl.backupKeyBtn.addEventListener('click', async () => {
      const C = cryptoApi();
      await ensureStudentVaultLoaded();
      if (!C || (!studentVaultState.publicIdentity && !studentVaultState.threads.length)) {
        setStatus(fbEl.keyBackupStatus, 'لا توجد محادثات بعد لعمل نسخة احتياطية منها.', false);
        return;
      }
      const pass = window.prompt('أدخل كلمة سر لحماية النسخة الاحتياطية (8 حروف أو أرقام على الأقل):');
      if (!pass) return;
      if (pass.length < 8) {
        setStatus(fbEl.keyBackupStatus, 'كلمة سر النسخة الاحتياطية يجب أن تكون 8 حروف على الأقل.', false);
        return;
      }
      setStatus(fbEl.keyBackupStatus, 'جاري تشفير النسخة الاحتياطية...', true);
      try {
        const code = await C.exportStudentBackupFromIdb(pass);
        try {
          await navigator.clipboard.writeText(code);
          setStatus(fbEl.keyBackupStatus, '✓ تم نسخ كود الاستعادة المشفّر بنجاح. لن يعمل بدون كلمة السر التي اخترتها.', true);
        } catch (_) {
          window.prompt('انسخ كود الاستعادة المشفّر واحفظه في مكان آمن:', code);
        }
      } catch (_) {
        setStatus(fbEl.keyBackupStatus, 'تعذر إنشاء النسخة الاحتياطية المشفّرة.', false);
      }
    });
  }
  if (fbEl.restoreKeyBtn) {
    fbEl.restoreKeyBtn.addEventListener('click', async () => {
      const C = cryptoApi();
      if (!C) return;
      const raw = window.prompt('الصق كود الاستعادة المشفّر (MNU-E2EE-V2:...):');
      if (!raw) return;
      const pass = window.prompt('أدخل كلمة سر النسخة الاحتياطية لفك تشفيرها:');
      if (!pass) return;
      setStatus(fbEl.keyBackupStatus, 'جاري فك تشفير النسخة الاحتياطية...', true);
      try {
        studentVaultState = await C.importAndPersistStudentBackup(raw, pass);
        studentVaultLoaded = true;
        setStatus(fbEl.keyBackupStatus, '✓ تم فك تشفير واستعادة مفتاحك ومحادثاتك بنجاح!', true);
        loadMyFeedbackReplies(false, true);
      } catch (_) {
        setStatus(fbEl.keyBackupStatus, 'كود الاستعادة أو كلمة السر غير صحيحة.', false);
      }
    });
  }
  if (fbEl.closeBtn) fbEl.closeBtn.addEventListener('click', () => closeFeedbackModal(false));
  if (fbEl.backdrop) {
    fbEl.backdrop.addEventListener('click', (e) => {
      if (e.target === fbEl.backdrop) closeFeedbackModal(false);
    });
  }
  if (fbEl.imageInput) fbEl.imageInput.addEventListener('change', () => handlePickStudentImage(fbEl.imageInput.files && fbEl.imageInput.files[0], 'compose'));
  if (fbEl.imageClearBtn) fbEl.imageClearBtn.addEventListener('click', () => clearPendingImage('compose'));
  if (fbEl.replyImageInput) fbEl.replyImageInput.addEventListener('change', () => handlePickStudentImage(fbEl.replyImageInput.files && fbEl.replyImageInput.files[0], 'reply'));
  if (fbEl.replyImageClearBtn) fbEl.replyImageClearBtn.addEventListener('click', () => clearPendingImage('reply'));

  if (fbEl.catGroup) {
    fbEl.catGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fb-cat]');
      if (!btn) return;
      fbCategory = btn.dataset.fbCat;
      fbEl.catGroup.querySelectorAll('[data-fb-cat]').forEach((b) => {
        b.classList.toggle('active', b.dataset.fbCat === fbCategory);
      });
    });
  }

  async function buildRecipientsForStudent(studentVault) {
    const keysRes = await callRpc('chat_get_active_admin_keys', {}, false);
    const admins = keysRes && Array.isArray(keysRes.admins) ? keysRes.admins : [];
    if (!admins.length) throw new Error('E2EE_NOT_READY');
    await verifyAndPinAdminKeys(admins);
    const pub = studentVault && studentVault.publicIdentity ? studentVault.publicIdentity.publicKeyJwk : null;
    if (!pub) throw new Error('CRYPTO_MISSING');
    return [
      { keyId: 'student', publicKeyJwk: pub },
      ...admins.map((a) => ({ keyId: a.id, publicKeyJwk: a.public_key_jwk }))
    ];
  }

  if (fbEl.form) {
    fbEl.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const C = cryptoApi();
      const msg = (fbEl.message ? fbEl.message.value : '').trim();
      if (msg.length < 1 && !pendingComposeImage) {
        setStatus(fbEl.status, 'اكتب رسالة أو أرفق صورة على الأقل.', false);
        return;
      }
      if (!C) {
        setStatus(fbEl.status, 'متصفحك لا يدعم التشفير الحديث.', false);
        return;
      }
      const ctx = getContext();
      if (fbEl.submitBtn) {
        fbEl.submitBtn.disabled = true;
        fbEl.submitBtn.textContent = '🔒 جاري التشفير والإرسال...';
      }
      try {
        const studentId = await getOrCreateStudentIdentity();
        const recipients = await buildRecipientsForStudent(studentId);
        const nameVal = fbEl.senderName ? fbEl.senderName.value.trim() : '';
        const viewportStr = `${window.innerWidth || 0}x${window.innerHeight || 0}`;
        const pageRouteStr = window.location.hash && window.location.hash !== '#owner-stats' ? window.location.hash : '';
        const lectureLabelStr = [ctx.lectureLabel, ctx.item].filter(Boolean).join(' · ');

        // UNIFIED CHAT PER STUDENT: Always append into the student's existing encrypted thread if one exists!
        const existingCandidates = getOrderedExistingCreds();
        const deadThreadIds = new Set();
        let appendedThreadId = null;

        for (const cand of existingCandidates) {
          const candHash = await C.sha256Hex(cand.token);
          const catLbl = CATEGORY_LABELS[fbCategory] || 'طلب جديد';
          const subjLbl = SUBJECT_SHORT[ctx.subject] || SUBJECT_LABELS[ctx.subject] || '';
          const locParts = [subjLbl, lectureLabelStr].filter(Boolean);
          const reportTag = `📌 ${catLbl}${locParts.length ? ` · ${locParts.join(' · ')}` : ''}`;
          const taggedText = msg ? `${reportTag}\n${msg}` : reportTag;
          const nameEncExisting = nameVal ? await C.encryptFieldForRecipients(nameVal, recipients, candHash) : null;
          const encExisting = await C.encryptAndSignMessage({
            plaintext: taggedText,
            recipients,
            imageBytes: pendingComposeImage ? pendingComposeImage.bytes : null,
            threadTokenHash: candHash,
            senderRole: 'student',
            signPrivateKey: studentId.runtimeHandles
          });

          const appendRes = await callRpc('chat_send_student_message_v2', {
            p_thread_id: cand.thread_id,
            p_thread_token: cand.token,
            p_ciphertext_b64: encExisting.ciphertext_b64,
            p_iv_b64: encExisting.iv_b64,
            p_wrapped_keys: encExisting.wrapped_keys,
            p_signature_b64: encExisting.signature_b64,
            p_has_image: encExisting.has_image,
            p_image_iv_b64: encExisting.image_iv_b64,
            p_image_size_bytes: encExisting.image_size_bytes,
            p_image_sha384_b64: encExisting.image_sha384_b64,
            p_crypto_version: 2,
            p_category: fbCategory,
            p_sender_name_enc: nameEncExisting,
            p_subject: ctx.subject || 'home',
            p_lecture_label: lectureLabelStr,
            p_section: ctx.section || 'home',
            p_viewport: viewportStr,
            p_app_version: String(window.APP_VERSION || ''),
            p_theme_pref: ctx.theme || 'light',
            p_page_route: pageRouteStr
          }, false);

          if (appendRes && appendRes.ok && appendRes.message_id) {
            if (encExisting.has_image && encExisting.imageCipherBytes) {
              await C.uploadEncryptedImage({
                supabaseUrl: baseUrl(),
                apiKey: apiKey(),
                threadId: cand.thread_id,
                messageId: appendRes.message_id,
                threadToken: cand.token,
                cipherBytes: encExisting.imageCipherBytes
              });
            }
            const remaining = loadStudentCreds().filter((x) => !deadThreadIds.has(x.thread_id) && x.thread_id !== cand.thread_id);
            remaining.unshift(cand);
            await saveStudentCreds(remaining);
            appendedThreadId = cand.thread_id;
            break;
          } else if (appendRes && (appendRes.error === 'UNAUTHORIZED' || appendRes.error === 'NOT_FOUND')) {
            // Thread was deleted on the server -> prune stale credential and try next or create fresh
            deadThreadIds.add(cand.thread_id);
            continue;
          } else if (appendRes && appendRes.error === 'BLOCKED') {
            setStatus(fbEl.status, 'عذراً، تم إيقاف المراسلة من هذا الجهاز.', false);
            return;
          } else if (appendRes && appendRes.error === 'TOO_FAST') {
            setStatus(fbEl.status, 'أرسلت رسائل كثيرة بسرعة، انتظر قليلاً ثم حاول مرة أخرى.', false);
            return;
          } else {
            setStatus(fbEl.status, 'تعذر إرسال الرسالة المشفّرة. حاول مرة أخرى.', false);
            return;
          }
        }

        if (appendedThreadId) {
          if (fbEl.message) fbEl.message.value = '';
          clearPendingImage('compose');
          studentPinnedListView = false;
          activeStudentThreadId = appendedThreadId;
          setStatus(fbEl.status, '✓ تم إرسال رسالتك داخل نفس المحادثة المشفّرة بنجاح!', true);
          switchFbModalTab('replies');
          return;
        }

        if (deadThreadIds.size > 0) {
          const alive = loadStudentCreds().filter((x) => !deadThreadIds.has(x.thread_id));
          await saveStudentCreds(alive);
        }

        // First-time student chat (or previous thread deleted by owner): create ONE persistent thread
        const threadSecret = C.generateThreadSecret();
        const tokenHash = await C.sha256Hex(threadSecret);
        const nameEnc = nameVal ? await C.encryptFieldForRecipients(nameVal, recipients, tokenHash) : null;
        const enc = await C.encryptAndSignMessage({
          plaintext: msg,
          recipients,
          imageBytes: pendingComposeImage ? pendingComposeImage.bytes : null,
          threadTokenHash: tokenHash,
          senderRole: 'student',
          signPrivateKey: studentId.runtimeHandles
        });

        const res = await callRpc('chat_start_thread_v2', {
          p_visitor_id: visitorId,
          p_thread_token_hash: tokenHash,
          p_student_pub_key_jwk: studentId.publicIdentity.publicKeyJwk,
          p_student_sign_pub_key_jwk: studentId.publicIdentity.signPublicKeyJwk,
          p_category: fbCategory,
          p_sender_name_enc: nameEnc,
          p_subject: ctx.subject || 'home',
          p_lecture_label: lectureLabelStr,
          p_section: ctx.section || 'home',
          p_device_type: deviceType,
          p_os_family: osFamily,
          p_browser_family: browserFamily,
          p_viewport: viewportStr,
          p_app_version: String(window.APP_VERSION || ''),
          p_theme_pref: ctx.theme || 'light',
          p_page_route: pageRouteStr,
          p_ciphertext_b64: enc.ciphertext_b64,
          p_iv_b64: enc.iv_b64,
          p_wrapped_keys: enc.wrapped_keys,
          p_signature_b64: enc.signature_b64,
          p_has_image: enc.has_image,
          p_image_iv_b64: enc.image_iv_b64,
          p_image_size_bytes: enc.image_size_bytes,
          p_image_sha384_b64: enc.image_sha384_b64,
          p_crypto_version: 2
        }, false);

        if (res && res.ok && res.thread_id && res.message_id) {
          if (enc.has_image && enc.imageCipherBytes) {
            await C.uploadEncryptedImage({
              supabaseUrl: baseUrl(),
              apiKey: apiKey(),
              threadId: res.thread_id,
              messageId: res.message_id,
              threadToken: threadSecret,
              cipherBytes: enc.imageCipherBytes
            });
          }
          const creds = loadStudentCreds().slice();
          creds.unshift({ thread_id: res.thread_id, token: threadSecret, created_at: new Date().toISOString() });
          await saveStudentCreds(creds);
          if (fbEl.message) fbEl.message.value = '';
          clearPendingImage('compose');
          studentPinnedListView = false;
          activeStudentThreadId = res.thread_id;
          updateSameChatHintUI();
          setStatus(fbEl.status, '✓ تم تشفير رسالتك وتوقيعها رقمياً وإرسالها بنجاح!', true);
          switchFbModalTab('replies');
        } else if (res && res.error === 'BLOCKED') {
          setStatus(fbEl.status, 'عذراً، تم إيقاف المراسلة من هذا الجهاز.', false);
        } else if (res && res.error === 'TOO_FAST') {
          setStatus(fbEl.status, 'انتظر قليلاً قبل فتح محادثة جديدة (حماية ضد الإغراق).', false);
        } else if (res && res.error === 'E2EE_NOT_READY') {
          setStatus(fbEl.status, 'الإدارة لم تفعّل مفاتيح التشفير بعد. حاول لاحقاً.', false);
        } else {
          setStatus(fbEl.status, 'تعذر إرسال الرسالة المشفّرة. حاول مرة أخرى.', false);
        }
      } catch (err) {
        const m = String(err && err.message ? err.message : '');
        if (m === 'E2EE_NOT_READY') setStatus(fbEl.status, 'الإدارة لم تفعّل مفاتيح التشفير بعد. تواصل مع صاحب المنصة لتفعيل خزنة التشفير أولاً.', false);
        else setStatus(fbEl.status, 'تعذر التشفير أو الاتصال بالخادم الآن.', false);
      } finally {
        if (fbEl.submitBtn) {
          fbEl.submitBtn.disabled = false;
          fbEl.submitBtn.textContent = '🔒 إرسال رسالة مشفّرة ←';
        }
      }
    });
  }

  if (fbEl.threadReplyForm) {
    fbEl.threadReplyForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const C = cryptoApi();
      const tid = activeStudentThreadId;
      const token = tid ? findThreadToken(tid) : '';
      const msg = (fbEl.replyTextInput ? fbEl.replyTextInput.value : '').trim();
      if (!C || !tid || !token) return;
      if (msg.length < 1 && !pendingReplyImage) {
        setStatus(fbEl.replyStatus, 'اكتب رسالة أو أرفق صورة.', false);
        return;
      }
      if (fbEl.replySendBtn) {
        fbEl.replySendBtn.disabled = true;
        fbEl.replySendBtn.textContent = 'جاري الإرسال...';
      }
      try {
        const studentId = await getOrCreateStudentIdentity();
        const recipients = await buildRecipientsForStudent(studentId);
        const tokenHash = await C.sha256Hex(token);
        const enc = await C.encryptAndSignMessage({
          plaintext: msg,
          recipients,
          imageBytes: pendingReplyImage ? pendingReplyImage.bytes : null,
          threadTokenHash: tokenHash,
          senderRole: 'student',
          signPrivateKey: studentId.runtimeHandles
        });
        const res = await callRpc('chat_send_student_message_v2', {
          p_thread_id: tid,
          p_thread_token: token,
          p_ciphertext_b64: enc.ciphertext_b64,
          p_iv_b64: enc.iv_b64,
          p_wrapped_keys: enc.wrapped_keys,
          p_signature_b64: enc.signature_b64,
          p_has_image: enc.has_image,
          p_image_iv_b64: enc.image_iv_b64,
          p_image_size_bytes: enc.image_size_bytes,
          p_image_sha384_b64: enc.image_sha384_b64,
          p_crypto_version: 2
        }, false);
        if (res && res.ok && res.message_id) {
          if (enc.has_image && enc.imageCipherBytes) {
            await C.uploadEncryptedImage({
              supabaseUrl: baseUrl(),
              apiKey: apiKey(),
              threadId: tid,
              messageId: res.message_id,
              threadToken: token,
              cipherBytes: enc.imageCipherBytes
            });
          }
          if (fbEl.replyTextInput) fbEl.replyTextInput.value = '';
          clearPendingImage('reply');
          setStatus(fbEl.replyStatus, '', true);
          await loadMyFeedbackReplies(false, true);
        } else if (res && res.error === 'TOO_FAST') {
          setStatus(fbEl.replyStatus, 'أرسلت رسائل كثيرة بسرعة، انتظر قليلاً.', false);
        } else if (res && res.error === 'BLOCKED') {
          setStatus(fbEl.replyStatus, 'تم إيقاف المراسلة من هذا الجهاز.', false);
        } else {
          setStatus(fbEl.replyStatus, 'تعذر إرسال الرد.', false);
        }
      } catch (_) {
        setStatus(fbEl.replyStatus, 'حدث خطأ أثناء تشفير أو إرسال الرد.', false);
      } finally {
        if (fbEl.replySendBtn) {
          fbEl.replySendBtn.disabled = false;
          fbEl.replySendBtn.textContent = 'إرسال ←';
        }
      }
    });
  }


  // =========================================================================
  // LAZY-LOADED OWNER COMMAND CENTER BRIDGE (Loads ~115 KB ONLY when Owner opens it!)
  // =========================================================================
  window.__MNU_ANALYTICS_BRIDGE__ = {
    DASHBOARD_REFRESH_MS,
    isConfigured,
    callRpc,
    baseUrl,
    apiKey,
    visitorId,
    openChatLightbox,
    isOwnerIgnored,
    setOwnerIgnored,
    getBaseHistorySnapshot,
    fbEl,
    SUBJECT_LABELS,
    SUBJECT_SHORT,
    SECTION_LABELS,
    DEVICE_LABELS,
    OS_LABELS,
    BROWSER_LABELS,
    REFERRER_LABELS,
    CATEGORY_LABELS,
    STATUS_LABELS,
    escapeHtml,
    formatMinutesAr,
    formatAgoAr,
    formatDateTimeAr,
    formatHourLabel
  };

  let ownerDashPromise = null;
  function loadOwnerDashboard() {
    if (window.__MNU_OWNER_DASHBOARD__) return Promise.resolve(window.__MNU_OWNER_DASHBOARD__);
    if (ownerDashPromise) return ownerDashPromise;
    ownerDashPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      const v = encodeURIComponent(window.APP_VERSION || '20261227-30');
      s.src = `owner_dashboard.js?v=${v}`;
      s.async = true;
      s.onload = () => {
        if (window.__MNU_OWNER_DASHBOARD__) resolve(window.__MNU_OWNER_DASHBOARD__);
        else {
          ownerDashPromise = null;
          reject(new Error('Owner dashboard failed to initialize'));
        }
      };
      s.onerror = () => {
        ownerDashPromise = null;
        reject(new Error('Failed to load owner_dashboard.js'));
      };
      document.head.appendChild(s);
    });
    return ownerDashPromise;
  }

  function triggerOwnerModal(fromHashChange) {
    if (IS_EMBEDDED_FRAME) return;
    suspendRatingGateForOwner();
    loadOwnerDashboard()
      .then((dash) => dash.openOwnerModal(fromHashChange === true))
      .catch(() => {});
  }

  // Close open modals cleanly on Browser/Mobile Back
  window.addEventListener('popstate', (e) => {
    const ov = e.state && typeof e.state === 'object' ? e.state.mnuOverlay : null;
    if (fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden') && ov !== 'feedback') {
      closeFeedbackModal(true);
    }
    if (window.__MNU_OWNER_DASHBOARD__ && window.__MNU_OWNER_DASHBOARD__.isOpen() && ov !== 'owner') {
      window.__MNU_OWNER_DASHBOARD__.closeOwnerModal(true);
    }
  });

  // Trigger 1: URL hash `#owner-stats` (stripped immediately once loaded)
  function checkHashTrigger(fromHashChange) {
    if (window.location.hash === '#owner-stats') {
      triggerOwnerModal(fromHashChange === true);
    }
  }
  window.addEventListener('hashchange', () => checkHashTrigger(true));
  setTimeout(() => checkHashTrigger(false), 120);

  // Trigger 2: 5 rapid taps on topbar badge ONLY while on the Home screen
  const brandBadge = document.getElementById('brandBadge');
  if (brandBadge) {
    let tapTimes = [];
    brandBadge.addEventListener('click', (e) => {
      const ctx = getContext();
      if (ctx.subject !== 'home') {
        tapTimes = [];
        return;
      }
      const now = Date.now();
      tapTimes = tapTimes.filter((t) => now - t < 2000);
      tapTimes.push(now);
      if (tapTimes.length >= 5) {
        e.stopPropagation();
        e.preventDefault();
        tapTimes = [];
        triggerOwnerModal(false);
      }
    });
  }

  // Trigger 3: Desktop keyboard shortcut Ctrl+Shift+Alt+A & Escape closes open modals
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.altKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      triggerOwnerModal(false);
      return;
    }
    if (e.key === 'Escape') {
      if (lightboxEl.backdrop && !lightboxEl.backdrop.classList.contains('hidden')) {
        closeChatLightbox();
        return;
      }
      if (annEl.modal && !annEl.modal.classList.contains('hidden')) dismissActiveModalAnnouncements();
      else if (window.__MNU_OWNER_DASHBOARD__ && window.__MNU_OWNER_DASHBOARD__.handleEscape()) return;
      else if (fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden')) closeFeedbackModal(false);
    }
  });
  // =========================================================================
  // LIVE OWNER BROADCAST NOTIFICATIONS (MULTI-ACTIVE BANNERS + MODALS)
  // =========================================================================
  const DISMISSED_ANN_KEY = 'mnu_dismissed_ann_ids_v1';
  const annEl = {
    bannersWrap: document.getElementById('siteAnnouncementBanners'),
    modal: document.getElementById('siteAnnouncementModal'),
    modalTitle: document.getElementById('siteAnnModalTitle'),
    modalList: document.getElementById('siteAnnModalList'),
    modalDismissBtn: document.getElementById('siteAnnModalDismissBtn'),
    modalCloseBtn: document.getElementById('siteAnnModalCloseBtn')
  };

  let activeAnnouncementsList = [];
  let shownModalIds = [];
  let lastAnnCheckAt = 0;
  let lastRenderedAnnSig = '';
  const recordedSeenAnnIds = new Set();

  function loadDismissedAnnIds() {
    try {
      const raw = localStorage.getItem(DISMISSED_ANN_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.map(Number) : [];
    } catch (_) {
      return [];
    }
  }

  function saveDismissedAnnIds(ids) {
    const clean = (Array.isArray(ids) ? ids : [ids]).map(Number).filter(Boolean);
    if (!clean.length) return;
    const set = new Set(loadDismissedAnnIds());
    clean.forEach((id) => set.add(id));
    try {
      localStorage.setItem(DISMISSED_ANN_KEY, JSON.stringify([...set].slice(-40)));
    } catch (_) {}
  }

  function markAnnouncementSeenOnce(id) {
    const num = Number(id);
    if (!num || recordedSeenAnnIds.has(num) || !isConfigured() || isOwnerIgnored()) return;
    recordedSeenAnnIds.add(num);
    callRpc('mark_announcement_seen', { p_announcement_id: num, p_visitor_id: visitorId }, false).catch(() => {});
  }

  function jumpToAnnouncementRoute(route) {
    if (!route) return;
    if (typeof window.navigateToRouteHash === 'function') {
      window.navigateToRouteHash(route);
    } else {
      window.location.hash = route;
    }
  }

  function dismissSingleBanner(id) {
    saveDismissedAnnIds([id]);
    renderAllStudentAnnouncements();
  }

  function dismissActiveModalAnnouncements() {
    if (shownModalIds.length) {
      saveDismissedAnnIds(shownModalIds);
      shownModalIds = [];
    }
    if (annEl.modal) annEl.modal.classList.add('hidden');
  }

  function renderAllStudentAnnouncements() {
    const dismissed = new Set(loadDismissedAnnIds());
    const pending = activeAnnouncementsList.filter((a) => a && a.id && !dismissed.has(Number(a.id)));
    const banners = pending.filter((a) => a.display_style === 'banner');
    const modals = pending.filter((a) => a.display_style !== 'banner');
    const ownerOpen = Boolean(window.__MNU_OWNER_DASHBOARD__ && window.__MNU_OWNER_DASHBOARD__.isOpen());

    // 1. Render ALL active banners simultaneously
    if (annEl.bannersWrap) {
      if (!banners.length) {
        annEl.bannersWrap.innerHTML = '';
        annEl.bannersWrap.classList.add('hidden');
      } else {
        annEl.bannersWrap.innerHTML = banners
          .map((a) => {
            const ctaText = a.action_label || 'افتح الآن ←';
            return `
              <div class="site-ann-banner" data-ann-banner-id="${a.id}" role="status" aria-live="polite">
                <div class="site-ann-banner-main">
                  <span class="site-ann-badge">📢 إشعار</span>
                  <strong>${escapeHtml(a.title)}</strong>
                  <span>${escapeHtml(a.message)}</span>
                </div>
                <div class="site-ann-banner-actions">
                  ${a.action_route ? `<button class="btn-sm btn-primary" type="button" data-ann-jump-route="${escapeHtml(a.action_route)}" data-ann-jump-id="${a.id}" data-ann-jump-kind="banner">${escapeHtml(ctaText)}</button>` : ''}
                  <button class="icon-btn site-ann-close-btn" type="button" data-ann-dismiss-banner="${a.id}" aria-label="إغلاق الإشعار">✕</button>
                </div>
              </div>
            `;
          })
          .join('');
        annEl.bannersWrap.classList.remove('hidden');
        banners.forEach((a) => markAnnouncementSeenOnce(a.id));
      }
    }

    // 2. Render ALL active modal notices together (simultaneously alongside banners!)
    if (annEl.modal && annEl.modalList) {
      if (!modals.length || ownerOpen || isRatingGateOpen()) {
        shownModalIds = [];
        annEl.modal.classList.add('hidden');
      } else {
        shownModalIds = modals.map((a) => Number(a.id));
        if (annEl.modalTitle) {
          annEl.modalTitle.textContent = modals.length === 1
            ? modals[0].title
            : `لديك ${modals.length} إشعارات جديدة من إدارة المنصة`;
        }
        annEl.modalList.innerHTML = modals
          .map((a) => {
            const ctaText = a.action_label || 'افتح الآن ←';
            return `
              <article class="site-ann-modal-item">
                ${modals.length > 1 ? `<h4 class="site-ann-item-title">${escapeHtml(a.title)}</h4>` : ''}
                <div class="site-ann-time">نُشر في: ${escapeHtml(formatDateTimeAr(a.created_at))}</div>
                <div class="site-ann-body">${escapeHtml(a.message)}</div>
                ${a.action_route ? `<div class="site-ann-item-cta"><button class="btn-sm btn-primary" type="button" data-ann-jump-route="${escapeHtml(a.action_route)}" data-ann-jump-id="${a.id}" data-ann-jump-kind="modal">${escapeHtml(ctaText)}</button></div>` : ''}
              </article>
            `;
          })
          .join('');
        annEl.modal.classList.remove('hidden');
        modals.forEach((a) => markAnnouncementSeenOnce(a.id));
      }
    }
  }

  async function checkSiteAnnouncement(forceNow) {
    if (!isConfigured()) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    const now = Date.now();
    if (!forceNow && now - lastAnnCheckAt < 45000) return;
    lastAnnCheckAt = now;
    try {
      const res = await callRpc('get_active_announcement', {}, false);
      if (!res || !res.ok) return;
      const list = Array.isArray(res.announcements)
        ? res.announcements
        : res.announcement
          ? [res.announcement]
          : [];
      const sig = list.map((x) => `${x.id}:${x.display_style}:${x.title}:${x.message}`).join('|');
      activeAnnouncementsList = list;
      if (sig === lastRenderedAnnSig && !forceNow) return;
      lastRenderedAnnSig = sig;
      renderAllStudentAnnouncements();
    } catch (_) {}
  }


  if (annEl.bannersWrap) {
    annEl.bannersWrap.addEventListener('click', (e) => {
      const dismissBtn = e.target.closest('[data-ann-dismiss-banner]');
      if (dismissBtn) {
        dismissSingleBanner(Number(dismissBtn.dataset.annDismissBanner));
        return;
      }
      const jumpBtn = e.target.closest('[data-ann-jump-route]');
      if (jumpBtn) {
        const route = jumpBtn.dataset.annJumpRoute;
        const id = Number(jumpBtn.dataset.annJumpId);
        if (id) dismissSingleBanner(id);
        jumpToAnnouncementRoute(route);
      }
    });
  }
  if (annEl.modalList) {
    annEl.modalList.addEventListener('click', (e) => {
      const jumpBtn = e.target.closest('[data-ann-jump-route]');
      if (!jumpBtn) return;
      const route = jumpBtn.dataset.annJumpRoute;
      dismissActiveModalAnnouncements();
      jumpToAnnouncementRoute(route);
    });
  }
  if (annEl.modalCloseBtn) annEl.modalCloseBtn.addEventListener('click', dismissActiveModalAnnouncements);
  if (annEl.modalDismissBtn) annEl.modalDismissBtn.addEventListener('click', dismissActiveModalAnnouncements);
  if (annEl.modal) {
    annEl.modal.addEventListener('click', (e) => {
      if (e.target === annEl.modal) dismissActiveModalAnnouncements();
    });
  }

  // Auto-check owner broadcasts (all visitors) & INSTANT encrypted chat reply monitor
  if (isConfigured() && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
    setTimeout(() => checkSiteAnnouncement(true), 900);
    setTimeout(() => pollStudentChatLightweight(true), 600);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkSiteAnnouncement(false);
        pollStudentChatLightweight(true);
      }
    });
    window.addEventListener('focus', () => pollStudentChatLightweight(true));
    setInterval(() => {
      if (document.visibilityState === 'visible') {
        checkSiteAnnouncement(false);
      }
    }, 90000);
    setInterval(() => {
      const modalOpen = fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden');
      if (document.visibilityState === 'visible' && !modalOpen) {
        pollStudentChatLightweight(true);
      }
    }, 5000);
  }

  // =========================================================================
  // MANDATORY ONE-TIME 5-STAR PLATFORM RATING GATE (Zero-Lockout Safe!)
  // Shows ONCE per visitor; rating (1-5) is required, comment is optional.
  // Never blocks Owner Dashboard (#owner-stats / Desktop App) or offline users!
  // =========================================================================
  const PLATFORM_RATING_KEY = 'mnu_platform_rating_v1';
  const PLATFORM_RATING_COOKIE = 'mnu_rated_v1';
  const PLATFORM_RATING_IDB_NAME = 'mnu_rating_vault_db';
  const RATING_LABELS = {
    1: '⭐ نجمة واحدة (1 / 5) — ضعيف جداً، قولنا إيه اللي مضايقك نصلّحه',
    2: '⭐⭐ نجمتان (2 / 5) — يحتاج تحسينات، رأيك يساعدنا نطوّره',
    3: '⭐⭐⭐ 3 نجوم (3 / 5) — جيد، شاركنا إيه اللي ناقصه',
    4: '⭐⭐⭐⭐ 4 نجوم (4 / 5) — ممتاز جداً! شكراً لدعمك',
    5: '⭐⭐⭐⭐⭐ 5 نجوم (5 / 5) — رائع جداً! ربنا يوفقك في الامتحانات 🤍'
  };

  let ratingCompletedInMemory = false;
  let ratingGateSuspendedForOwner = window.location.hash === '#owner-stats';
  let ratingGateBound = false;

  const ratingEl = {
    backdrop: document.getElementById('platformRatingModal'),
    form: document.getElementById('ratingGateForm'),
    starsRow: document.getElementById('ratingStarsRow'),
    sentiment: document.getElementById('ratingSentimentLabel'),
    comment: document.getElementById('ratingCommentInput'),
    charCount: document.getElementById('ratingCharCount'),
    status: document.getElementById('ratingGateStatus'),
    submitBtn: document.getElementById('ratingSubmitBtn')
  };

  function getAppShellEl() {
    return document.querySelector('.app-shell');
  }

  function idbRatingRead() {
    return new Promise((resolve) => {
      try {
        if (!window.indexedDB) { resolve(null); return; }
        const req = indexedDB.open(PLATFORM_RATING_IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('flags')) db.createObjectStore('flags');
        };
        req.onerror = () => resolve(null);
        req.onsuccess = () => {
          try {
            const db = req.result;
            const tx = db.transaction('flags', 'readonly');
            const g = tx.objectStore('flags').get('rated');
            g.onsuccess = () => { try { db.close(); } catch (_) {} resolve(g.result || null); };
            g.onerror = () => { try { db.close(); } catch (_) {} resolve(null); };
          } catch (_) {
            resolve(null);
          }
        };
      } catch (_) {
        resolve(null);
      }
    });
  }

  function idbRatingWrite(record) {
    try {
      if (!window.indexedDB) return;
      const req = indexedDB.open(PLATFORM_RATING_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('flags')) db.createObjectStore('flags');
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction('flags', 'readwrite');
          tx.objectStore('flags').put(record, 'rated');
          if (visitorId) tx.objectStore('flags').put(visitorId, 'vid');
          tx.oncomplete = () => { try { db.close(); } catch (_) {} };
        } catch (_) {}
      };
    } catch (_) {}
  }

  function idbVidRead() {
    return new Promise((resolve) => {
      try {
        if (!window.indexedDB) { resolve(''); return; }
        const req = indexedDB.open(PLATFORM_RATING_IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('flags')) db.createObjectStore('flags');
        };
        req.onerror = () => resolve('');
        req.onsuccess = () => {
          try {
            const db = req.result;
            const tx = db.transaction('flags', 'readonly');
            const g = tx.objectStore('flags').get('vid');
            g.onsuccess = () => { try { db.close(); } catch (_) {} resolve(typeof g.result === 'string' ? g.result : ''); };
            g.onerror = () => { try { db.close(); } catch (_) {} resolve(''); };
          } catch (_) {
            resolve('');
          }
        };
      } catch (_) {
        resolve('');
      }
    });
  }

  async function cacheStorageRatingRead() {
    try {
      if (!('caches' in window) || !window.caches || typeof window.caches.open !== 'function') return null;
      const cache = await window.caches.open('mnu-rating-vault-v1');
      const resp = await cache.match('/__mnu_rated_flag__');
      if (!resp) return null;
      const parsed = await resp.json();
      if (parsed && Number(parsed.rating) >= 1 && Number(parsed.rating) <= 5) return parsed;
    } catch (_) {}
    return null;
  }

  function cacheStorageRatingWrite(record) {
    try {
      if (!('caches' in window) || !window.caches || typeof window.caches.open !== 'function') return;
      window.caches.open('mnu-rating-vault-v1').then((cache) => {
        const body = JSON.stringify({
          rating: record.rating,
          submittedAt: record.submittedAt || new Date().toISOString(),
          vid: visitorId || '',
          synced: record.synced !== false
        });
        cache.put('/__mnu_rated_flag__', new Response(body, { headers: { 'Content-Type': 'application/json' } })).catch(() => {});
      }).catch(() => {});
    } catch (_) {}
  }

  function hasExistingStudyProgressLocally() {
    try {
      if (localStorage.getItem('mnu_last_study_v1')) return true;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (/_qbank_state_|mnu_midterm_state_|mnu_final_exam_last_|mnu_quran_/.test(k)) {
          return true;
        }
      }
    } catch (_) {}
    return false;
  }

  function loadSavedPlatformRating() {
    try {
      const raw = localStorage.getItem(PLATFORM_RATING_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Number(parsed.rating) >= 1 && Number(parsed.rating) <= 5) {
          return parsed;
        }
      }
    } catch (_) {}
    try {
      const sraw = sessionStorage.getItem(PLATFORM_RATING_KEY);
      if (sraw) {
        const parsed = JSON.parse(sraw);
        if (parsed && Number(parsed.rating) >= 1 && Number(parsed.rating) <= 5) {
          return parsed;
        }
      }
    } catch (_) {}
    const ck = readCookieVal(PLATFORM_RATING_COOKIE);
    if (ck && /^[1-5]$/.test(ck)) {
      return { rating: Number(ck), synced: true, fromCookie: true };
    }
    return null;
  }

  function savePlatformRatingLocal(record) {
    ratingCompletedInMemory = true;
    const safeRec = record && typeof record === 'object' ? record : { rating: 5, synced: true };
    const ratingDigit = Math.min(5, Math.max(1, Math.round(Number(safeRec.rating || 5))));
    try {
      localStorage.setItem(PLATFORM_RATING_KEY, JSON.stringify(safeRec));
    } catch (_) {}
    try {
      sessionStorage.setItem(PLATFORM_RATING_KEY, JSON.stringify(safeRec));
    } catch (_) {}
    writePersistentCookie(PLATFORM_RATING_COOKIE, String(ratingDigit), 400);
    const idbPayload = { rating: ratingDigit, submittedAt: safeRec.submittedAt || new Date().toISOString(), synced: safeRec.synced !== false };
    idbRatingWrite(idbPayload);
    cacheStorageRatingWrite(idbPayload);
  }

  // Instant cross-tab sync: if the student submits a rating in Tab A, Tab B unlocks immediately!
  window.addEventListener('storage', (e) => {
    if (e && e.key === PLATFORM_RATING_KEY && e.newValue) {
      ratingCompletedInMemory = true;
      unlockRatingGateSafe();
    }
  });

  function isRatingGateOpen() {
    return Boolean(ratingEl.backdrop && !ratingEl.backdrop.classList.contains('hidden'));
  }

  function unlockRatingGateSafe() {
    try {
      if (ratingEl.backdrop) ratingEl.backdrop.classList.add('hidden');
      document.body.classList.remove('rating-gate-locked');
      const shell = getAppShellEl();
      if (shell) shell.inert = false;
    } catch (_) {}
  }

  function suspendRatingGateForOwner() {
    ratingGateSuspendedForOwner = true;
    unlockRatingGateSafe();
  }

  function callRpcWithTimeout(fnName, payload, timeoutMs) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error('TIMEOUT'));
        }
      }, timeoutMs || 6000);
      callRpc(fnName, payload, false)
        .then((res) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(res);
          }
        })
        .catch((err) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        });
    });
  }

  function buildRatingPayload(starCount, commentText) {
    const ctx = getContext();
    let tz = '';
    try {
      tz = (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || '';
    } catch (_) {}
    const scrW = window.screen && window.screen.width ? window.screen.width : 0;
    const scrH = window.screen && window.screen.height ? window.screen.height : 0;
    const route = window.location.hash && window.location.hash !== '#owner-stats' ? window.location.hash : '';
    return {
      p_visitor_id: visitorId,
      p_session_id: getActiveSessionId(),
      p_rating: starCount,
      p_comment: String(commentText || '').trim().slice(0, 1500),
      p_device_type: deviceType,
      p_os_family: osFamily,
      p_browser_family: browserFamily,
      p_referrer_source: referrerSource,
      p_viewport: `${window.innerWidth || 0}x${window.innerHeight || 0}`,
      p_screen_res: scrW && scrH ? `${scrW}x${scrH}` : '',
      p_timezone: String(tz).slice(0, 64),
      p_language: String((navigator && navigator.language) || '').slice(0, 32),
      p_theme_pref: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
      p_app_version: String(window.APP_VERSION || '').slice(0, 32),
      p_page_route: String(route).slice(0, 160),
      p_subject: String((ctx && ctx.subject) || 'home').slice(0, 40)
    };
  }

  async function retryUnsyncedRatingInBackground(saved) {
    if (!saved || saved.synced !== false || !saved.payload || !isConfigured()) return;
    try {
      const res = await callRpcWithTimeout('submit_platform_rating_v1', saved.payload, 6000);
      if (res && res.ok) {
        savePlatformRatingLocal({
          rating: saved.rating,
          comment: saved.comment || '',
          submittedAt: saved.submittedAt || new Date().toISOString(),
          synced: true
        });
      }
    } catch (_) {}
  }

  async function initPlatformRatingGate() {
    try {
      if (!ratingEl.backdrop || !ratingEl.form || !ratingEl.starsRow) return;
      if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
      if (ratingGateSuspendedForOwner || window.location.hash === '#owner-stats' || isOwnerIgnored() || isAutomatedOrPreviewBot()) {
        unlockRatingGateSafe();
        return;
      }
      if (window.__MNU_OWNER_DASHBOARD__ && window.__MNU_OWNER_DASHBOARD__.isOpen()) {
        unlockRatingGateSafe();
        return;
      }

      // Wait briefly for silent version sync so a fresh deploy redirect NEVER interrupts or re-triggers the rating gate!
      if (window.__MNU_VERSION_SYNC_PROMISE__ && typeof window.__MNU_VERSION_SYNC_PROMISE__.then === 'function') {
        try {
          await Promise.race([
            window.__MNU_VERSION_SYNC_PROMISE__,
            new Promise((r) => setTimeout(r, 1400))
          ]);
        } catch (_) {}
      }

      const saved = loadSavedPlatformRating();
      if (saved || ratingCompletedInMemory) {
        unlockRatingGateSafe();
        // Mirror existing localStorage flag into cookie + IndexedDB + CacheStorage + sessionStorage so it NEVER repeats!
        if (saved) savePlatformRatingLocal(saved);
        if (saved && saved.synced === false) {
          setTimeout(() => retryUnsyncedRatingInBackground(saved), 2500);
        }
        return;
      }

      // Check IndexedDB & CacheStorage backups in parallel BEFORE querying server or showing modal
      const [idbSaved, cacheSaved, idbVid] = await Promise.all([
        idbRatingRead(),
        cacheStorageRatingRead(),
        idbVidRead()
      ]);
      const localBackup = (idbSaved && Number(idbSaved.rating) >= 1 && Number(idbSaved.rating) <= 5)
        ? idbSaved
        : ((cacheSaved && Number(cacheSaved.rating) >= 1 && Number(cacheSaved.rating) <= 5) ? cacheSaved : null);
      if (localBackup) {
        savePlatformRatingLocal(localBackup);
        unlockRatingGateSafe();
        return;
      }

      // Check Supabase server by visitor_id (plus recovered IDB vid & server-computed device_fp for in-app browsers)
      const checkVid = (idbVid && idbVid.length >= 10 && /^[A-Za-z0-9_-]+$/.test(idbVid)) ? idbVid : visitorId;
      if (isConfigured() && checkVid) {
        let tz = '';
        try { tz = (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || ''; } catch (_) {}
        const scrW = window.screen && window.screen.width ? window.screen.width : 0;
        const scrH = window.screen && window.screen.height ? window.screen.height : 0;
        const checkParams = {
          p_visitor_id: checkVid,
          p_os_family: osFamily,
          p_device_type: deviceType,
          p_screen_res: scrW && scrH ? `${scrW}x${scrH}` : '',
          p_timezone: String(tz).slice(0, 64),
          p_language: String((navigator && navigator.language) || '').slice(0, 32)
        };
        let serverCheckedOk = false;
        try {
          const chk = await callRpcWithTimeout('check_visitor_rated_v1', checkParams, 4500);
          if (chk && chk.ok) {
            serverCheckedOk = true;
            if (chk.rated === true) {
              savePlatformRatingLocal({ rating: 5, submittedAt: new Date().toISOString(), synced: true, fromServer: true });
              unlockRatingGateSafe();
              return;
            }
          }
        } catch (_) {}

        // If slow mobile network timed out for a returning student who already studied here, retry once cleanly instead of nagging
        if (!serverCheckedOk && hasExistingStudyProgressLocally()) {
          try {
            const chk2 = await callRpcWithTimeout('check_visitor_rated_v1', checkParams, 4500);
            if (chk2 && chk2.ok && chk2.rated === true) {
              savePlatformRatingLocal({ rating: 5, submittedAt: new Date().toISOString(), synced: true, fromServer: true });
              unlockRatingGateSafe();
              return;
            }
          } catch (_) {
            // Transient offline/timeout for an established student: skip showing on this load rather than double-prompting
            unlockRatingGateSafe();
            return;
          }
        }
      }

      // Re-check owner suspension or cross-tab completion that might have occurred during async checks
      if (ratingCompletedInMemory || ratingGateSuspendedForOwner || window.location.hash === '#owner-stats' || isOwnerIgnored()) {
        unlockRatingGateSafe();
        return;
      }

      const starButtons = Array.from(ratingEl.starsRow.querySelectorAll('[data-star]'));
      if (starButtons.length !== 5) return;

      let selectedRating = 0;
      let hoverRating = 0;
      let submitting = false;

      function paintStars() {
        const visualVal = hoverRating || selectedRating;
        starButtons.forEach((btn) => {
          const n = Number(btn.dataset.star);
          btn.classList.toggle('is-active', n <= selectedRating);
          btn.classList.toggle('is-hover', hoverRating > 0 && n <= hoverRating);
          btn.classList.toggle('is-lit', n <= visualVal);
          btn.setAttribute('aria-checked', String(n === selectedRating));
        });
        if (ratingEl.sentiment) {
          ratingEl.sentiment.textContent = visualVal > 0
            ? (RATING_LABELS[visualVal] || `${visualVal} / 5`)
            : 'اختر عدد النجوم أولاً للمتابعة (إجباري)';
          ratingEl.sentiment.classList.toggle('is-chosen', selectedRating > 0);
        }
        if (ratingEl.submitBtn && !submitting) {
          ratingEl.submitBtn.disabled = selectedRating < 1;
        }
      }

      function showRatingStatus(msg, isError) {
        if (!ratingEl.status) return;
        if (!msg) {
          ratingEl.status.textContent = '';
          ratingEl.status.className = 'rating-gate-status hidden';
          return;
        }
        ratingEl.status.textContent = msg;
        ratingEl.status.className = `rating-gate-status ${isError ? 'is-error' : 'is-success'}`;
      }

      function nudgeStarsRequired() {
        ratingEl.starsRow.classList.remove('is-shake');
        void ratingEl.starsRow.offsetWidth;
        ratingEl.starsRow.classList.add('is-shake');
        showRatingStatus('اختر تقييمك بالنجوم أولاً (من 1 إلى 5) علشان تقدر تكمل.', true);
      }

      if (!ratingGateBound) {
        ratingGateBound = true;

        starButtons.forEach((btn) => {
          const val = Number(btn.dataset.star);
          btn.addEventListener('click', () => {
            if (submitting) return;
            selectedRating = val;
            hoverRating = 0;
            showRatingStatus('', false);
            paintStars();
          });
          btn.addEventListener('mouseenter', () => {
            if (submitting) return;
            hoverRating = val;
            paintStars();
          });
          btn.addEventListener('keydown', (e) => {
            if (submitting) return;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
              e.preventDefault();
              selectedRating = Math.min(5, (selectedRating || val) + 1);
              paintStars();
              const target = starButtons[selectedRating - 1];
              if (target) target.focus();
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
              e.preventDefault();
              selectedRating = Math.max(1, (selectedRating || val) - 1);
              paintStars();
              const target = starButtons[selectedRating - 1];
              if (target) target.focus();
            }
          });
        });

        ratingEl.starsRow.addEventListener('mouseleave', () => {
          if (hoverRating !== 0) {
            hoverRating = 0;
            paintStars();
          }
        });

        if (ratingEl.comment && ratingEl.charCount) {
          ratingEl.comment.addEventListener('input', () => {
            ratingEl.charCount.textContent = `${ratingEl.comment.value.length} / 1500`;
          });
        }

        // Backdrop click NEVER closes the mandatory gate — gently reminds the user to pick stars
        ratingEl.backdrop.addEventListener('click', (e) => {
          if (e.target === ratingEl.backdrop && !submitting) {
            nudgeStarsRequired();
          }
        });

        ratingEl.form.addEventListener('submit', async (e) => {
          e.preventDefault();
          if (submitting) return;
          if (selectedRating < 1 || selectedRating > 5) {
            nudgeStarsRequired();
            return;
          }

          submitting = true;
          if (ratingEl.submitBtn) {
            ratingEl.submitBtn.disabled = true;
            ratingEl.submitBtn.textContent = 'جاري حفظ تقييمك...';
          }
          showRatingStatus('', false);

          const commentText = ratingEl.comment ? ratingEl.comment.value.trim().slice(0, 1500) : '';
          const payload = buildRatingPayload(selectedRating, commentText);
          const submittedAt = new Date().toISOString();

          // Save IMMEDIATELY across all 4 local layers BEFORE awaiting network so closing/refreshing
          // mid-submit can NEVER cause the rating prompt to appear again!
          savePlatformRatingLocal({
            rating: selectedRating,
            comment: commentText,
            submittedAt,
            synced: false,
            payload
          });

          let synced = false;
          if (isConfigured()) {
            try {
              const res = await callRpcWithTimeout('submit_platform_rating_v1', payload, 6000);
              if (res && res.ok) synced = true;
            } catch (_) {
              synced = false;
            }
          }

          if (synced) {
            savePlatformRatingLocal({
              rating: selectedRating,
              comment: commentText,
              submittedAt,
              synced: true
            });
          }

          showRatingStatus('✓ شكراً لتقييمك! بالتوفيق في الامتحانات 🤍', false);
          if (ratingEl.submitBtn) {
            ratingEl.submitBtn.textContent = 'تم الحفظ ✓';
          }

          setTimeout(() => {
            unlockRatingGateSafe();
            renderAllStudentAnnouncements();
          }, 550);
        });
      }

      paintStars();
      ratingEl.backdrop.classList.remove('hidden');
      document.body.classList.add('rating-gate-locked');
      const shell = getAppShellEl();
      if (shell) shell.inert = true;
    } catch (_) {
      // Ultimate failsafe: NEVER trap the user behind an inert shell!
      unlockRatingGateSafe();
    }
  }

  // Launch mandatory one-time rating gate slightly after DOM settles (still skips #owner-stats / owner mode)
  setTimeout(initPlatformRatingGate, 220);
})();
