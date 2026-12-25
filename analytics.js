(function () {
  'use strict';

  // =========================================================================
  // Supabase Private Analytics Connection (Publishable key only — zero secrets!)
  // Your secret PIN is bcrypt-hashed inside an unexposed Postgres schema.
  // =========================================================================
  const ANALYTICS_CONFIG = window.MNU_ANALYTICS_CONFIG || {
    supabaseUrl: 'https://zroganewqpxtxqcbwzxf.supabase.co',
    supabasePublishableKey: 'sb_publishable_E13oVrAUIpP9DtvTO8Qe_w_1nr-fmL5'
  };

  const VISITOR_ID_KEY = 'mnu_vid_v1';
  const SESSION_ID_KEY = 'mnu_sid_v1';
  const IGNORE_OWNER_KEY = 'mnu_owner_ignore_v1';
  const OWNER_PIN_SESSION_KEY = 'mnu_owner_pin_session_v1';

  const HEARTBEAT_INTERVAL_MS = 25000;
  const IDLE_TIMEOUT_MS = 180000; // Pause time counting after 3 min of zero interaction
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

  function detectDeviceType() {
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet/i.test(ua)) return 'tablet';
    if (/Android|iPhone|iPod|Mobile/i.test(ua)) return 'mobile';
    return 'desktop';
  }

  function currentSubjectKey() {
    if (typeof window.getCurrentAnalyticsSubject === 'function') {
      const s = window.getCurrentAnalyticsSubject();
      if (s === 'cp' || s === 'dl' || s === 'ailab') return s;
    }
    return 'home';
  }

  // Active time accumulator (counts ONLY while tab is visible and user was active recently)
  const visitorId = getOrCreateVisitorId();
  const sessionId = getOrCreateSessionId();
  const deviceType = detectDeviceType();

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

    callRpc(
      'track_visit_heartbeat',
      {
        p_visitor_id: visitorId,
        p_session_id: sessionId,
        p_subject: currentSubjectKey(),
        p_seconds_delta: delta,
        p_device_type: deviceType
      },
      forceKeepalive
    ).catch(() => {
      pendingSeconds = Math.min(pendingSeconds + delta, 90);
    });
  }

  // Trigger initial visit heartbeat cleanly + periodic presence/minutes heartbeat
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

  // Allow app.js to notify immediately on subject switch
  window.notifyAnalyticsSubjectChange = function () {
    markInteraction();
    if (isConfigured() && !isOwnerIgnored()) sendHeartbeat(false);
  };

  // =========================================================================
  // SECRET OWNER ANALYTICS MODAL (Completely hidden from normal students!)
  // Open via: URL hash `#owner-stats` OR 5 rapid taps on the topbar brand badge
  // =========================================================================
  const SUBJECT_LABELS = {
    home: 'الشاشة الرئيسية',
    cp: 'الإدراك الحاسوبي (CP)',
    dl: 'التعلم العميق (Deep Learning)',
    ailab: 'معمل الذكاء الاصطناعي (AI Lab)'
  };

  const DEVICE_LABELS = {
    mobile: 'موبايل 📱',
    tablet: 'تابلت 📲',
    desktop: 'كمبيوتر 💻'
  };

  const modalEl = {
    backdrop: document.getElementById('ownerStatsModal'),
    closeBtn: document.getElementById('ownerCloseBtn'),
    setupNotice: document.getElementById('ownerSetupNotice'),
    lockView: document.getElementById('ownerLockView'),
    pinForm: document.getElementById('ownerPinForm'),
    pinInput: document.getElementById('ownerPinInput'),
    pinError: document.getElementById('ownerPinError'),
    rememberPinChk: document.getElementById('ownerRememberPin'),
    dashView: document.getElementById('ownerDashView'),
    refreshBtn: document.getElementById('ownerRefreshBtn'),
    toggleChangePinBtn: document.getElementById('ownerToggleChangePinBtn'),
    changePinBox: document.getElementById('ownerChangePinBox'),
    changePinForm: document.getElementById('ownerChangePinForm'),
    newPinInput: document.getElementById('ownerNewPinInput'),
    changePinStatus: document.getElementById('ownerChangePinStatus'),
    lockOutBtn: document.getElementById('ownerLockOutBtn'),
    ignoreSelfChk: document.getElementById('ownerIgnoreSelfChk'),
    lastUpdatedText: document.getElementById('ownerLastUpdated'),
    kpiLive: document.getElementById('kpiLiveNow'),
    kpiLiveSub: document.getElementById('kpiLiveSub'),
    kpiTotalVisits: document.getElementById('kpiTotalVisits'),
    kpiTodayVisits: document.getElementById('kpiTodayVisits'),
    kpiUnique: document.getElementById('kpiUniqueVisitors'),
    kpiTodayUnique: document.getElementById('kpiTodayUnique'),
    kpiMinutes: document.getElementById('kpiTotalMinutes'),
    kpiMinutesSub: document.getElementById('kpiMinutesSub'),
    subjectList: document.getElementById('ownerSubjectBreakdown'),
    liveFeedList: document.getElementById('ownerLiveFeed')
  };

  let activeOwnerPin = null;
  let refreshTimer = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMinutesAr(mins) {
    const num = Number(mins || 0);
    if (num < 60) return `${num.toFixed(1)} دقيقة`;
    const hrs = Math.floor(num / 60);
    const rem = Math.round(num % 60);
    return `${num.toFixed(1)} دقيقة (${hrs} س ${rem} د)`;
  }

  function stopAutoRefresh() {
    if (refreshTimer) {
      clearInterval(refreshTimer);
      refreshTimer = null;
    }
  }

  function closeOwnerModal() {
    if (!modalEl.backdrop) return;
    modalEl.backdrop.classList.add('hidden');
    stopAutoRefresh();
    if (window.location.hash === '#owner-stats') {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (_) {}
    }
  }

  function renderDashboardData(data) {
    modalEl.kpiLive.textContent = String(data.live_online_now ?? 0);
    modalEl.kpiLiveSub.textContent = `أجهزة فريدة الآن: ${data.live_unique_now ?? 0}`;

    modalEl.kpiTotalVisits.textContent = String(data.total_visits ?? 0);
    modalEl.kpiTodayVisits.textContent = `زيارات اليوم: ${data.today_visits ?? 0}`;

    modalEl.kpiUnique.textContent = String(data.unique_visitors ?? 0);
    modalEl.kpiTodayUnique.textContent = `فريدين اليوم: ${data.today_unique ?? 0}`;

    const totalMins = Number(data.total_minutes ?? 0);
    const avgMins = Number(data.avg_minutes ?? 0);
    const todayMins = Number(data.today_minutes ?? 0);
    modalEl.kpiMinutes.textContent = `${totalMins.toFixed(1)}`;
    modalEl.kpiMinutesSub.textContent = `اليوم: ${todayMins.toFixed(1)} د · المتوسط: ${avgMins.toFixed(1)} د/زيارة`;

    const subjects = Array.isArray(data.by_subject) ? data.by_subject : [];
    if (!subjects.length) {
      modalEl.subjectList.innerHTML = '<div class="owner-empty">لا توجد زيارات مسجلة بعد.</div>';
    } else {
      modalEl.subjectList.innerHTML = subjects
        .map((row) => {
          const label = SUBJECT_LABELS[row.subject] || row.subject;
          return `
            <div class="owner-row-item">
              <div class="owner-row-main">
                <strong>${escapeHtml(label)}</strong>
                <span class="owner-row-meta">${row.visits} زيارة · ${row.unique_visitors} زائر فريد · ${formatMinutesAr(row.minutes)}</span>
              </div>
              <span class="owner-live-chip ${row.live_now > 0 ? 'is-live' : ''}">
                ${row.live_now > 0 ? `● ${row.live_now} متصل الآن` : '0 الآن'}
              </span>
            </div>
          `;
        })
        .join('');
    }

    const liveList = Array.isArray(data.live_sessions) ? data.live_sessions : [];
    if (!liveList.length) {
      modalEl.liveFeedList.innerHTML = '<div class="owner-empty">لا يوجد زوار متصلون حالياً في آخر 75 ثانية.</div>';
    } else {
      modalEl.liveFeedList.innerHTML = liveList
        .map((s) => {
          const subjLabel = SUBJECT_LABELS[s.subject] || s.subject;
          const devLabel = DEVICE_LABELS[s.device] || s.device;
          const ago = Number(s.seconds_ago || 0);
          const agoText = ago <= 5 ? 'الآن' : `منذ ${ago} ث`;
          return `
            <div class="owner-row-item">
              <div class="owner-row-main">
                <strong>${escapeHtml(subjLabel)}</strong>
                <span class="owner-row-meta">${escapeHtml(devLabel)} · مدة الجلسة: ${Number(s.minutes || 0).toFixed(1)} دقيقة</span>
              </div>
              <span class="owner-live-chip is-live">${agoText}</span>
            </div>
          `;
        })
        .join('');
    }

    const nowStr = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    modalEl.lastUpdatedText.textContent = `آخر تحديث: ${nowStr} (تحديث تلقائي كل 15 ثانية)`;
  }

  async function fetchAndShowDashboard(pin, silent = false) {
    if (!silent) {
      modalEl.pinError.classList.add('hidden');
      modalEl.pinError.textContent = '';
    }
    try {
      const data = await callRpc('get_owner_analytics', { p_pin: pin }, false);
      if (!data || data.authorized === false) {
        if (!silent) {
          if (data && data.error === 'PIN_LOCKED') {
            const secs = Number(data.retry_after_seconds || 120);
            modalEl.pinError.textContent = `تم قفل المحاولات مؤقتاً للحماية. حاول بعد ${secs} ثانية.`;
          } else {
            modalEl.pinError.textContent = 'الرقم السري غير صحيح. حاول مرة أخرى.';
          }
          modalEl.pinError.classList.remove('hidden');
        }
        activeOwnerPin = null;
        try { sessionStorage.removeItem(OWNER_PIN_SESSION_KEY); } catch (_) {}
        return;
      }

      activeOwnerPin = pin;
      if (modalEl.rememberPinChk && modalEl.rememberPinChk.checked) {
        try { sessionStorage.setItem(OWNER_PIN_SESSION_KEY, pin); } catch (_) {}
      }
      modalEl.setupNotice.classList.add('hidden');
      modalEl.lockView.classList.add('hidden');
      modalEl.dashView.classList.remove('hidden');
      if (modalEl.ignoreSelfChk) modalEl.ignoreSelfChk.checked = isOwnerIgnored();
      renderDashboardData(data);

      stopAutoRefresh();
      refreshTimer = setInterval(() => {
        if (activeOwnerPin && !modalEl.backdrop.classList.contains('hidden')) {
          fetchAndShowDashboard(activeOwnerPin, true);
        }
      }, DASHBOARD_REFRESH_MS);
    } catch (err) {
      if (!silent) {
        const msg = String(err && err.message ? err.message : '');
        if (msg === 'NOT_CONFIGURED') {
          modalEl.setupNotice.classList.remove('hidden');
          modalEl.lockView.classList.add('hidden');
          modalEl.dashView.classList.add('hidden');
          return;
        }
        modalEl.pinError.textContent = 'تعذر الاتصال بخادم الإحصائيات الآن. تأكد من الاتصال بالإنترنت.';
        modalEl.pinError.classList.remove('hidden');
      }
    }
  }

  function openOwnerModal() {
    if (!modalEl.backdrop) return;
    modalEl.backdrop.classList.remove('hidden');
    modalEl.pinError.classList.add('hidden');

    if (!isConfigured()) {
      modalEl.setupNotice.classList.remove('hidden');
      modalEl.lockView.classList.add('hidden');
      modalEl.dashView.classList.add('hidden');
      return;
    }

    modalEl.setupNotice.classList.add('hidden');

    let savedPin = activeOwnerPin;
    if (!savedPin) {
      try { savedPin = sessionStorage.getItem(OWNER_PIN_SESSION_KEY); } catch (_) {}
    }
    if (savedPin) {
      fetchAndShowDashboard(savedPin, false);
    } else {
      modalEl.dashView.classList.add('hidden');
      modalEl.lockView.classList.remove('hidden');
      if (modalEl.pinInput) {
        modalEl.pinInput.value = '';
        setTimeout(() => modalEl.pinInput.focus(), 50);
      }
    }
  }

  if (modalEl.closeBtn) {
    modalEl.closeBtn.addEventListener('click', closeOwnerModal);
  }
  if (modalEl.backdrop) {
    modalEl.backdrop.addEventListener('click', (e) => {
      if (e.target === modalEl.backdrop) closeOwnerModal();
    });
  }
  if (modalEl.pinForm) {
    modalEl.pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pin = (modalEl.pinInput ? modalEl.pinInput.value : '').trim();
      if (!pin) {
        modalEl.pinError.textContent = 'من فضلك أدخل الرقم السري أولاً.';
        modalEl.pinError.classList.remove('hidden');
        return;
      }
      fetchAndShowDashboard(pin, false);
    });
  }
  if (modalEl.refreshBtn) {
    modalEl.refreshBtn.addEventListener('click', () => {
      if (activeOwnerPin) fetchAndShowDashboard(activeOwnerPin, false);
    });
  }
  if (modalEl.toggleChangePinBtn && modalEl.changePinBox) {
    modalEl.toggleChangePinBtn.addEventListener('click', () => {
      modalEl.changePinBox.classList.toggle('hidden');
      if (modalEl.changePinStatus) modalEl.changePinStatus.classList.add('hidden');
      if (!modalEl.changePinBox.classList.contains('hidden') && modalEl.newPinInput) {
        modalEl.newPinInput.value = '';
        modalEl.newPinInput.focus();
      }
    });
  }
  if (modalEl.changePinForm) {
    modalEl.changePinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newPin = (modalEl.newPinInput ? modalEl.newPinInput.value : '').trim();
      if (!activeOwnerPin) return;
      if (newPin.length < 4) {
        modalEl.changePinStatus.textContent = 'الرقم السري الجديد يجب أن يكون 4 حروف أو أرقام على الأقل.';
        modalEl.changePinStatus.className = 'owner-pin-error';
        return;
      }
      try {
        const res = await callRpc('change_owner_pin', { p_current_pin: activeOwnerPin, p_new_pin: newPin }, false);
        if (res && res.ok) {
          activeOwnerPin = newPin;
          try {
            if (sessionStorage.getItem(OWNER_PIN_SESSION_KEY)) {
              sessionStorage.setItem(OWNER_PIN_SESSION_KEY, newPin);
            }
          } catch (_) {}
          modalEl.newPinInput.value = '';
          modalEl.changePinStatus.textContent = '✓ تم تغيير الرقم السري وحفظه مشفّراً بنجاح!';
          modalEl.changePinStatus.className = 'owner-pin-success';
        } else {
          modalEl.changePinStatus.textContent = 'تعذر تغيير الرقم السري. تأكد من إدخال 4 حروف على الأقل.';
          modalEl.changePinStatus.className = 'owner-pin-error';
        }
      } catch (_) {
        modalEl.changePinStatus.textContent = 'حدث خطأ في الاتصال. حاول مرة أخرى.';
        modalEl.changePinStatus.className = 'owner-pin-error';
      }
    });
  }
  if (modalEl.lockOutBtn) {
    modalEl.lockOutBtn.addEventListener('click', () => {
      activeOwnerPin = null;
      try { sessionStorage.removeItem(OWNER_PIN_SESSION_KEY); } catch (_) {}
      stopAutoRefresh();
      modalEl.dashView.classList.add('hidden');
      if (modalEl.changePinBox) modalEl.changePinBox.classList.add('hidden');
      modalEl.lockView.classList.remove('hidden');
      if (modalEl.pinInput) modalEl.pinInput.value = '';
    });
  }
  if (modalEl.ignoreSelfChk) {
    modalEl.ignoreSelfChk.addEventListener('change', () => {
      setOwnerIgnored(modalEl.ignoreSelfChk.checked);
    });
  }

  // Secret Trigger 1: URL hash `#owner-stats`
  function checkHashTrigger() {
    if (window.location.hash === '#owner-stats') {
      openOwnerModal();
    }
  }
  window.addEventListener('hashchange', checkHashTrigger);
  setTimeout(checkHashTrigger, 120);

  // Secret Trigger 2: 5 rapid taps on the topbar badge (within 2.5 seconds)
  const brandBadge = document.getElementById('brandBadge');
  if (brandBadge) {
    let tapTimes = [];
    brandBadge.addEventListener('click', (e) => {
      const now = Date.now();
      tapTimes = tapTimes.filter((t) => now - t < 2500);
      tapTimes.push(now);
      if (tapTimes.length >= 5) {
        e.stopPropagation();
        e.preventDefault();
        tapTimes = [];
        openOwnerModal();
      }
    });
  }

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.backdrop && !modalEl.backdrop.classList.contains('hidden')) {
      closeOwnerModal();
    }
  });
})();
