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
  const SESSION_ID_KEY = 'mnu_sid_v1';
  const IGNORE_OWNER_KEY = 'mnu_owner_ignore_v1';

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

  function getOrCreateVisitorId() {
    try {
      let vid = localStorage.getItem(VISITOR_ID_KEY);
      if (!vid || vid.length < 10) {
        vid = randomId('v');
        localStorage.setItem(VISITOR_ID_KEY, vid);
      }
      return vid;
    } catch (_) {
      return randomId('v');
    }
  }

  function getOrCreateSessionId() {
    try {
      let sid = sessionStorage.getItem(SESSION_ID_KEY);
      if (!sid || sid.length < 10) {
        sid = randomId('s');
        sessionStorage.setItem(SESSION_ID_KEY, sid);
      }
      return sid;
    } catch (_) {
      return randomId('s');
    }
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
  const sessionId = getOrCreateSessionId();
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
    if (isOwnerIgnored()) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;

    const delta = pendingSeconds;
    if (hasSentInitialBeat && delta === 0 && document.visibilityState !== 'visible') return;
    pendingSeconds = 0;
    hasSentInitialBeat = true;

    const ctx = getContext();
    callRpc(
      'track_visit_heartbeat_v2',
      {
        p_visitor_id: visitorId,
        p_session_id: sessionId,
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
    if (isOwnerIgnored()) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    markInteraction();

    const ctx = getContext();
    callRpc(
      'track_analytics_event',
      {
        p_visitor_id: visitorId,
        p_session_id: sessionId,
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

  if (isConfigured()) {
    setTimeout(() => sendHeartbeat(false), 1200);
    setInterval(() => {
      if (document.visibilityState === 'visible') sendHeartbeat(false);
    }, HEARTBEAT_INTERVAL_MS);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        sendHeartbeat(true);
      } else {
        markInteraction();
        sendHeartbeat(false);
      }
    });

    window.addEventListener('pagehide', () => sendHeartbeat(true));
  }

  let notifyDebounce = null;
  window.notifyAnalyticsSubjectChange = function () {
    markInteraction();
    if (!isConfigured() || isOwnerIgnored()) return;
    if (notifyDebounce) clearTimeout(notifyDebounce);
    notifyDebounce = setTimeout(() => sendHeartbeat(false), 260);
  };

  // =========================================================================
  // LABELS & FORMATTERS (Auto-synced with window.SUBJECT_REGISTRY for scalability)
  // =========================================================================
  const SUBJECT_LABELS = {
    home: 'الشاشة الرئيسية',
    cp: 'الإدراك الحاسوبي (CP)',
    dl: 'التعلم العميق (Deep Learning)',
    ailab: 'معمل الذكاء الاصطناعي (AI Lab)'
  };

  const SUBJECT_SHORT = {
    home: 'الرئيسية',
    cp: 'CP',
    dl: 'Deep Learning',
    ailab: 'AI Lab'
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
    sheet: 'الشيت الأول',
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
  // STUDENT FEEDBACK MODAL (GROUP 6)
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
    myRepliesList: document.getElementById('fbMyRepliesList'),
    contextChip: document.getElementById('fbContextChip'),
    catGroup: document.getElementById('fbCategoryGroup'),
    senderName: document.getElementById('fbSenderName'),
    message: document.getElementById('fbMessage'),
    status: document.getElementById('fbStatus'),
    submitBtn: document.getElementById('fbSubmitBtn'),
    form: document.getElementById('fbForm')
  };

  let fbCategory = 'bug';
  let activeFbModalTab = 'compose';
  let myFeedbackItems = [];
  let myUnreadReplyCount = 0;
  let lastReplyCheckAt = 0;
  let shownReplyToastKey = '';
  const HAS_SENT_FB_KEY = 'mnu_has_sent_fb_v1';

  function hasSentFeedbackBefore() {
    try {
      return localStorage.getItem(HAS_SENT_FB_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function updateReplyBadgesUI() {
    const cnt = Number(myUnreadReplyCount || 0);
    if (fbEl.replyBadge) {
      fbEl.replyBadge.textContent = String(cnt);
      fbEl.replyBadge.classList.toggle('hidden', cnt <= 0);
    }
    if (fbEl.tabRepliesBadge) {
      fbEl.tabRepliesBadge.textContent = String(cnt);
      fbEl.tabRepliesBadge.classList.toggle('hidden', cnt <= 0);
    }
  }

  function showReplyNotificationToast(cnt) {
    if (cnt <= 0) return;
    const latestKey = (myFeedbackItems.find((x) => x.owner_reply && !x.reply_seen_at) || {}).replied_at || String(cnt);
    if (shownReplyToastKey === latestKey) return;
    shownReplyToastKey = latestKey;
    const existing = document.getElementById('fbReplyToast');
    if (existing) existing.remove();
    const toast = document.createElement('button');
    toast.id = 'fbReplyToast';
    toast.type = 'button';
    toast.className = 'update-toast fb-reply-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = cnt === 1
      ? '💬 وصلك رد جديد من صاحب المنصة على بلاغك — اضغط هنا لقراءته'
      : `💬 وصلك ${cnt} ردود جديدة من صاحب المنصة — اضغط هنا لقراءتها`;
    toast.addEventListener('click', () => {
      toast.remove();
      openFeedbackModal('replies');
    });
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('is-hiding');
      setTimeout(() => toast.remove(), 350);
    }, 6500);
  }

  function renderMyFeedbackReplies() {
    if (!fbEl.myRepliesList) return;
    if (!myFeedbackItems.length) {
      fbEl.myRepliesList.innerHTML =
        '<div class="owner-empty">لم ترسل أي بلاغ أو طلب من هذا الجهاز بعد. أرسل رسالتك من تبويب «إرسال بلاغ / طلب» وسوف يظهر لك رد صاحب المنصة هنا مباشرة.</div>';
      return;
    }
    fbEl.myRepliesList.innerHTML = myFeedbackItems
      .map((item) => {
        const cat = CATEGORY_LABELS[item.category] || item.category;
        const st = STATUS_LABELS[item.status] || item.status;
        const subj = SUBJECT_SHORT[item.subject] || item.subject || '';
        const ctxStr = [subj, item.lecture_label].filter(Boolean).join(' · ');
        const hasReply = Boolean(item.owner_reply && String(item.owner_reply).trim());
        const isUnreadReply = hasReply && !item.reply_seen_at;
        return `
          <article class="student-fb-item ${isUnreadReply ? 'is-unread-reply' : ''}">
            <div class="student-fb-item-top">
              <div class="owner-fb-meta-left">
                <span class="owner-fb-cat cat-${escapeHtml(item.category)}">${escapeHtml(cat)}</span>
                <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(item.created_at))}</span>
              </div>
              <span class="owner-live-chip ${hasReply ? 'is-live' : ''}">${escapeHtml(hasReply ? 'تم الرد' : st)}</span>
            </div>
            <p class="student-fb-msg">${escapeHtml(item.message)}</p>
            ${ctxStr ? `<div class="owner-row-meta">المكان: ${escapeHtml(ctxStr)}</div>` : ''}
            ${
              hasReply
                ? `
                  <div class="student-fb-owner-reply">
                    <div class="student-fb-reply-head">
                      <strong>↩ رد صاحب المنصة</strong>
                      <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(item.replied_at))}</span>
                    </div>
                    <p class="student-fb-reply-text">${escapeHtml(item.owner_reply)}</p>
                  </div>
                `
                : '<div class="student-fb-pending">⏳ في انتظار رد صاحب المنصة...</div>'
            }
          </article>
        `;
      })
      .join('');
  }

  async function markMyRepliesSeenNow() {
    if (!myUnreadReplyCount) return;
    try {
      const res = await callRpc('mark_my_feedback_replies_seen', { p_visitor_id: visitorId }, false);
      if (res && res.ok) {
        const nowIso = new Date().toISOString();
        myFeedbackItems = myFeedbackItems.map((x) => (x.owner_reply && !x.reply_seen_at ? { ...x, reply_seen_at: nowIso } : x));
        myUnreadReplyCount = 0;
        updateReplyBadgesUI();
      }
    } catch (_) {}
  }

  async function loadMyFeedbackReplies(showToastIfUnread, forceNow) {
    if (!isConfigured()) return;
    const now = Date.now();
    if (!forceNow && now - lastReplyCheckAt < 45000) return;
    lastReplyCheckAt = now;
    try {
      const res = await callRpc('get_my_feedback_messages', { p_visitor_id: visitorId }, false);
      if (!res || !res.ok) return;
      myFeedbackItems = Array.isArray(res.items) ? res.items : [];
      myUnreadReplyCount = Number(res.unread_reply_count || 0);
      if (myFeedbackItems.length) {
        try { localStorage.setItem(HAS_SENT_FB_KEY, '1'); } catch (_) {}
      }
      updateReplyBadgesUI();
      renderMyFeedbackReplies();
      const modalOpen = fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden');
      if (modalOpen && activeFbModalTab === 'replies' && myUnreadReplyCount > 0) {
        markMyRepliesSeenNow();
      } else if (showToastIfUnread && myUnreadReplyCount > 0) {
        showReplyNotificationToast(myUnreadReplyCount);
      }
    } catch (_) {}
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
      renderMyFeedbackReplies();
      loadMyFeedbackReplies(false, true).then(() => {
        if (activeFbModalTab === 'replies' && myUnreadReplyCount > 0) {
          markMyRepliesSeenNow();
        }
      });
    } else if (fbEl.message) {
      setTimeout(() => fbEl.message.focus(), 50);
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

  function closeFeedbackModal(fromPopState) {
    const wasOpen = fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden');
    if (fbEl.backdrop) fbEl.backdrop.classList.add('hidden');
    if (wasOpen && fromPopState !== true && window.history.state && window.history.state.mnuOverlay === 'feedback') {
      try { window.history.back(); } catch (_) {}
    }
  }

  function openFeedbackModal(preferredTab) {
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
    if (fbEl.contextChip) {
      fbEl.contextChip.textContent = `مكانك الحالي: ${pieces.join(' · ')}`;
    }
    if (fbEl.status) {
      fbEl.status.className = 'hidden';
      fbEl.status.textContent = '';
    }
    fbEl.backdrop.classList.remove('hidden');
    const startTab = preferredTab === 'replies' || (!preferredTab && myUnreadReplyCount > 0) ? 'replies' : 'compose';
    switchFbModalTab(startTab);
    if (startTab === 'compose') {
      loadMyFeedbackReplies(false, true);
    }
    if (!wasOpen) {
      try {
        const keepHash = window.location.hash && window.location.hash !== '#owner-stats' ? window.location.hash : '';
        const cleanUrl = window.location.pathname + window.location.search + keepHash;
        const currOverlay = window.history.state && window.history.state.mnuOverlay;
        const overlayState = { ...getBaseHistorySnapshot(), mnuOverlay: 'feedback' };
        if (currOverlay === 'sidebar') {
          window.history.replaceState(overlayState, '', cleanUrl);
        } else if (currOverlay !== 'feedback') {
          window.history.pushState(overlayState, '', cleanUrl);
        }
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
  if (fbEl.closeBtn) fbEl.closeBtn.addEventListener('click', () => closeFeedbackModal(false));
  if (fbEl.backdrop) {
    fbEl.backdrop.addEventListener('click', (e) => {
      if (e.target === fbEl.backdrop) closeFeedbackModal(false);
    });
  }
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
  if (fbEl.form) {
    fbEl.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = (fbEl.message ? fbEl.message.value : '').trim();
      if (msg.length < 3) {
        fbEl.status.textContent = 'من فضلك اكتب 3 حروف على الأقل.';
        fbEl.status.className = 'owner-pin-error';
        return;
      }
      const ctx = getContext();
      if (fbEl.submitBtn) {
        fbEl.submitBtn.disabled = true;
        fbEl.submitBtn.textContent = 'جاري الإرسال...';
      }
      try {
        const viewportStr = `${window.innerWidth || 0}x${window.innerHeight || 0}`;
        const pageRouteStr = window.location.hash && window.location.hash !== '#owner-stats' ? window.location.hash : '';
        const res = await callRpc(
          'submit_student_feedback_v2',
          {
            p_visitor_id: visitorId,
            p_session_id: sessionId,
            p_category: fbCategory,
            p_sender_name: fbEl.senderName ? fbEl.senderName.value.trim() : '',
            p_message: msg,
            p_subject: ctx.subject || 'home',
            p_lecture_label: [ctx.lectureLabel, ctx.item].filter(Boolean).join(' · '),
            p_section: ctx.section || 'home',
            p_device_type: deviceType,
            p_os_family: osFamily,
            p_browser_family: browserFamily,
            p_viewport: viewportStr,
            p_app_version: String(window.APP_VERSION || ''),
            p_theme_pref: ctx.theme || 'light',
            p_page_route: pageRouteStr
          },
          false
        );
        if (res && res.ok) {
          if (fbEl.message) fbEl.message.value = '';
          try { localStorage.setItem(HAS_SENT_FB_KEY, '1'); } catch (_) {}
          fbEl.status.textContent = '✓ وصلت رسالتك بنجاح! تقدر تتابع رد صاحب المنصة من تبويب «رسائلك والردود».';
          fbEl.status.className = 'owner-pin-success';
          loadMyFeedbackReplies(false, true);
        } else if (res && res.error === 'BLOCKED') {
          fbEl.status.textContent = 'عذراً، تم إيقاف إرسال البلاغات من هذا الجهاز من قِبل إدارة المنصة.';
          fbEl.status.className = 'owner-pin-error';
        } else if (res && res.error === 'TOO_FAST') {
          fbEl.status.textContent = 'انتظر 25 ثانية قبل إرسال ملاحظة جديدة.';
          fbEl.status.className = 'owner-pin-error';
        } else {
          fbEl.status.textContent = 'تعذر إرسال الملاحظة، تأكد من طول النص وحاول مرة أخرى.';
          fbEl.status.className = 'owner-pin-error';
        }
      } catch (_) {
        fbEl.status.textContent = 'تعذر الاتصال بالخادم الآن. تأكد من الإنترنت وحاول مرة أخرى.';
        fbEl.status.className = 'owner-pin-error';
      } finally {
        if (fbEl.submitBtn) {
          fbEl.submitBtn.disabled = false;
          fbEl.submitBtn.textContent = 'إرسال الملاحظة ←';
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
      if (!modals.length || ownerOpen) {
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

  // Auto-check owner broadcasts (all visitors) & owner replies (feedback senders)
  if (isConfigured() && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
    setTimeout(() => checkSiteAnnouncement(true), 900);
    if (hasSentFeedbackBefore()) {
      setTimeout(() => loadMyFeedbackReplies(true, true), 1800);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkSiteAnnouncement(false);
        if (hasSentFeedbackBefore()) loadMyFeedbackReplies(true, false);
      }
    });
    setInterval(() => {
      if (document.visibilityState === 'visible') {
        checkSiteAnnouncement(false);
      }
    }, 90000);
    setInterval(() => {
      if (document.visibilityState === 'visible' && hasSentFeedbackBefore()) {
        loadMyFeedbackReplies(true, false);
      }
    }, 180000);
  }
})();
