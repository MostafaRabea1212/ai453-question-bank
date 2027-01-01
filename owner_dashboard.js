(function () {
  'use strict';

  const B = window.__MNU_ANALYTICS_BRIDGE__;
  if (!B) return;

  const {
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
  } = B;

  // =========================================================================
  // PROTECTED MULTI-ADMIN & E2EE COMMAND CENTER (1-SHOT LOCKOUT, RAM-ONLY KEYS)
  // =========================================================================
  const modalEl = {
    backdrop: document.getElementById('ownerStatsModal'),
    card: document.getElementById('ownerModalCard'),
    title: document.getElementById('ownerModalTitle'),
    closeBtn: document.getElementById('ownerCloseBtn'),
    headLiveBadge: document.getElementById('ownerHeadLiveBadge'),
    headLiveNum: document.getElementById('ownerHeadLiveNum'),
    setupNotice: document.getElementById('ownerSetupNotice'),
    lockView: document.getElementById('ownerLockView'),
    pinForm: document.getElementById('ownerPinForm'),
    userInput: document.getElementById('ownerUserInput'),
    pinInput: document.getElementById('ownerPinInput'),
    pinSubmitBtn: document.getElementById('ownerPinSubmitBtn'),
    pinError: document.getElementById('ownerPinError'),
    dashView: document.getElementById('ownerDynamicMount'),
    // Dynamically mounted strictly after server authentication succeeds:
    rangeGroup: null,
    lastUpdatedText: null,
    refreshBtn: null,
    exportCsvBtn: null,
    exportJsonBtn: null,
    lockOutBtn: null,
    tabNav: null,
    tabLivePill: null,
    tabVisitorsPill: null,
    tabRatingsPill: null,
    tabUnreadPill: null,
    tabSecurityBtn: null,
    panelOverview: null,
    panelLive: null,
    panelVisitors: null,
    panelRatings: null,
    visitorsFilterGroup: null,
    visitorsSortGroup: null,
    visitorsSearchInput: null,
    visitorsList: null,
    visitorsCountNote: null,
    visitorDrawerBackdrop: null,
    visitorDrawerTitle: null,
    visitorDrawerBody: null,
    visitorDrawerCloseBtn: null,
    panelContent: null,
    panelQuiz: null,
    panelDevices: null,
    panelInbox: null,
    panelSecurity: null,
    chatVaultBox: null,
    chatWorkspace: null,
    chatThreadsList: null,
    chatActiveBox: null,
    chatActiveHead: null,
    chatActiveStream: null,
    chatReplyForm: null,
    chatReplyInput: null,
    chatReplyImgInput: null,
    chatReplyImgWrap: null,
    chatReplyImgPreview: null,
    chatReplyImgClear: null,
    chatReplyResolveChk: null,
    chatReplySendBtn: null,
    chatReplyStatus: null,
    chatFilterGroup: null,
    chatRefreshBtn: null,
    annForm: null,
    annTitleInput: null,
    annMsgInput: null,
    annStyleSelect: null,
    annTargetSelect: null,
    annSubmitBtn: null,
    annStatus: null,
    annList: null,
    fbFilterGroup: null,
    feedbackList: null,
    dbUsageBox: null,
    toggleChangePinBtn: null,
    changePinBox: null,
    changePinForm: null,
    currentPinInput: null,
    newPinInput: null,
    changePinStatus: null,
    ignoreSelfChk: null
  };

  let activeOwnerToken = null;
  let activeAdminProfile = null;
  let unlockedKeyHandles = null; // Strictly RAM-only non-extractable CryptoKeys! Wiped on close/lock/5m idle!
  let vaultIdleTimer = null;
  const VAULT_IDLE_MS = 5 * 60 * 1000;
  let activeChatThreads = [];
  let activeChatAdmins = [];
  let activeAdminThreadId = null;
  let lastRenderedAdminChatSig = '';
  let activeChatFilter = 'all';
  let pendingAdminReplyImage = null;
  const adminImageUrlCache = new Map();
  let activeRange = 'all';
  let activeTab = 'overview';
  let activeDailyMetric = 'visits';
  let activeFbFilter = 'all';
  let activeVisitorFilter = 'all';
  let activeVisitorSort = 'last_seen';
  let visitorSearchQuery = '';
  let visitorsVisibleLimit = 60;
  let activeInspectVisitorId = null;
  let activeDrawerData = null;
  let activeDrawerSessionFilter = 'all';
  let activeDrawerEventFilter = 'all';
  let activeDrawerSearch = '';
  let drawerLastMaxEventId = 0;
  let visitorDrawerPollTimer = null;
  let visitorDrawerFetchBusy = false;
  let latestData = null;
  let latestRatingsData = null;
  let activeRatingFilter = 'all'; // 'all' | '5' | '4' | '3' | '2' | '1' | 'commented'
  let activeRatingSort = 'newest'; // 'newest' | 'lowest' | 'highest'
  let ratingSearchQuery = '';
  let latestExamsData = null;
  let activeExamFilter = 'all'; // 'all' | 'pass' | 'fail' | 'excellent' | 'timed_out'
  let activeExamSort = 'newest'; // 'newest' | 'highest' | 'lowest' | 'fastest'
  let activeExamIdFilter = 'all';
  let examSearchQuery = '';
  let latestSecurityData = null;
  let refreshTimer = null;
  let adminChatPollTimer = null;
  let fetchSeq = 0;

  function revokeAdminImageUrls() {
    adminImageUrlCache.forEach((url) => {
      try { URL.revokeObjectURL(url); } catch (_) {}
    });
    adminImageUrlCache.clear();
  }

  function clearPendingAdminImage() {
    pendingAdminReplyImage = null;
    if (modalEl.chatReplyImgInput) modalEl.chatReplyImgInput.value = '';
    if (modalEl.chatReplyImgWrap) modalEl.chatReplyImgWrap.classList.add('hidden');
    if (modalEl.chatReplyImgPreview && modalEl.chatReplyImgPreview.dataset.objUrl) {
      try { URL.revokeObjectURL(modalEl.chatReplyImgPreview.dataset.objUrl); } catch (_) {}
      delete modalEl.chatReplyImgPreview.dataset.objUrl;
      modalEl.chatReplyImgPreview.removeAttribute('src');
    }
  }

  function stopAutoRefresh() {
    if (refreshTimer) {
      clearInterval(refreshTimer);
      refreshTimer = null;
    }
    if (adminChatPollTimer) {
      clearInterval(adminChatPollTimer);
      adminChatPollTimer = null;
    }
  }

  function clearDynamicRefs() {
    modalEl.rangeGroup = null;
    modalEl.lastUpdatedText = null;
    modalEl.refreshBtn = null;
    modalEl.exportCsvBtn = null;
    modalEl.exportJsonBtn = null;
    modalEl.lockOutBtn = null;
    modalEl.tabNav = null;
    modalEl.tabLivePill = null;
    modalEl.tabVisitorsPill = null;
    modalEl.tabRatingsPill = null;
    modalEl.tabExamsPill = null;
    modalEl.tabUnreadPill = null;
    modalEl.tabSecurityBtn = null;
    modalEl.panelOverview = null;
    modalEl.panelLive = null;
    modalEl.panelVisitors = null;
    modalEl.panelRatings = null;
    modalEl.panelExams = null;
    modalEl.visitorsFilterGroup = null;
    modalEl.visitorsSortGroup = null;
    modalEl.visitorsSearchInput = null;
    modalEl.visitorsList = null;
    modalEl.visitorsCountNote = null;
    modalEl.visitorDrawerBackdrop = null;
    modalEl.visitorDrawerTitle = null;
    modalEl.visitorDrawerLivePill = null;
    modalEl.visitorDrawerRefreshBtn = null;
    modalEl.visitorDrawerBody = null;
    modalEl.visitorDrawerCloseBtn = null;
    modalEl.panelContent = null;
    modalEl.panelQuiz = null;
    modalEl.panelDevices = null;
    modalEl.panelInbox = null;
    modalEl.panelSecurity = null;
    modalEl.chatVaultBox = null;
    modalEl.chatWorkspace = null;
    modalEl.chatThreadsList = null;
    modalEl.chatActiveBox = null;
    modalEl.chatActiveHead = null;
    modalEl.chatActiveStream = null;
    modalEl.chatReplyForm = null;
    modalEl.chatReplyInput = null;
    modalEl.chatReplyImgInput = null;
    modalEl.chatReplyImgWrap = null;
    modalEl.chatReplyImgPreview = null;
    modalEl.chatReplyImgClear = null;
    modalEl.chatReplyResolveChk = null;
    modalEl.chatReplySendBtn = null;
    modalEl.chatReplyStatus = null;
    modalEl.chatFilterGroup = null;
    modalEl.chatRefreshBtn = null;
    modalEl.annForm = null;
    modalEl.annTitleInput = null;
    modalEl.annMsgInput = null;
    modalEl.annStyleSelect = null;
    modalEl.annTargetSelect = null;
    modalEl.annSubmitBtn = null;
    modalEl.annStatus = null;
    modalEl.annList = null;
    activeInspectVisitorId = null;
    activeDrawerData = null;
    stopVisitorDrawerPoll();
    modalEl.fbFilterGroup = null;
    modalEl.feedbackList = null;
    modalEl.dbUsageBox = null;
    modalEl.toggleChangePinBtn = null;
    modalEl.changePinBox = null;
    modalEl.changePinForm = null;
    modalEl.currentPinInput = null;
    modalEl.newPinInput = null;
    modalEl.changePinStatus = null;
    modalEl.ignoreSelfChk = null;
  }

  function resetVaultIdleTimer() {
    if (vaultIdleTimer) { clearTimeout(vaultIdleTimer); vaultIdleTimer = null; }
    if (!unlockedKeyHandles) return;
    vaultIdleTimer = setTimeout(() => {
      unlockedKeyHandles = null;
      revokeAdminImageUrls();
      clearPendingAdminImage();
      lastRenderedAdminChatSig = '';
      renderChatVaultSection();
    }, VAULT_IDLE_MS);
  }

  function destroyDashboardSession(revokeOnServer = true, keepalive = false) {
    const tokenToRevoke = activeOwnerToken;
    activeOwnerToken = null;
    activeAdminProfile = null;
    unlockedKeyHandles = null;
    if (vaultIdleTimer) { clearTimeout(vaultIdleTimer); vaultIdleTimer = null; }
    activeChatThreads = [];
    activeChatAdmins = [];
    activeAdminThreadId = null;
    lastRenderedAdminChatSig = '';
    latestData = null;
    latestRatingsData = null;
    latestExamsData = null;
    latestSecurityData = null;
    clearPendingAdminImage();
    revokeAdminImageUrls();
    fetchSeq++;
    stopVisitorDrawerPoll();
    stopAutoRefresh();

    if (tokenToRevoke && revokeOnServer && isConfigured()) {
      callRpc('owner_logout', { p_token: tokenToRevoke }, keepalive).catch(() => {});
    }

    if (modalEl.dashView) {
      modalEl.dashView.innerHTML = '';
      modalEl.dashView.classList.add('hidden');
    }
    clearDynamicRefs();

    if (modalEl.lockView) modalEl.lockView.classList.remove('hidden');
    if (modalEl.title) modalEl.title.textContent = 'التحقق من الهوية';
    if (modalEl.headLiveNum) modalEl.headLiveNum.textContent = '0';
    if (modalEl.pinInput) modalEl.pinInput.value = '';
    setFullscreenMode(false);
  }

  function closeOwnerModal(fromPopState) {
    const wasOpen = modalEl.backdrop && !modalEl.backdrop.classList.contains('hidden');
    destroyDashboardSession(true, false);
    if (modalEl.backdrop) modalEl.backdrop.classList.add('hidden');
    if (window.location.hash === '#owner-stats') {
      try {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      } catch (_) {}
    }
    if (wasOpen && fromPopState !== true && window.history.state && window.history.state.mnuOverlay === 'owner') {
      try { window.history.back(); } catch (_) {}
    }
  }

  function setFullscreenMode(on) {
    if (modalEl.card) modalEl.card.classList.toggle('is-fullscreen', Boolean(on));
    if (modalEl.headLiveBadge) modalEl.headLiveBadge.classList.toggle('hidden', !on);
  }

  function switchOwnerTab(tab) {
    activeTab = tab;
    if (modalEl.tabNav) {
      modalEl.tabNav.querySelectorAll('[data-owner-tab]').forEach((btn) => {
        const isAct = btn.dataset.ownerTab === tab;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-selected', String(isAct));
      });
    }
    const map = {
      overview: modalEl.panelOverview,
      live: modalEl.panelLive,
      visitors: modalEl.panelVisitors,
      exams: modalEl.panelExams,
      ratings: modalEl.panelRatings,
      content: modalEl.panelContent,
      quiz: modalEl.panelQuiz,
      devices: modalEl.panelDevices,
      inbox: modalEl.panelInbox,
      security: modalEl.panelSecurity
    };
    Object.keys(map).forEach((k) => {
      if (map[k]) map[k].classList.toggle('hidden', k !== tab);
    });
    if (tab === 'ratings' && activeOwnerToken) {
      fetchOwnerRatings(false);
    }
    if (tab === 'exams' && activeOwnerToken) {
      fetchOwnerExams(false);
    }
    if (tab === 'inbox' && activeOwnerToken) {
      renderChatVaultSection();
      fetchAdminChats();
    }
    if (tab === 'security' && activeOwnerToken && activeAdminProfile && activeAdminProfile.role === 'owner') {
      fetchOwnerSecurityPanel();
    }
  }

  // Reusable Horizontal Distribution Bar List (supports fixed maxOverride e.g. 100 for percentages)
  function renderBarList(rows, emptyMsg, maxOverride = null) {
    if (!rows || !rows.length) {
      return `<div class="owner-empty">${escapeHtml(emptyMsg || 'لا توجد بيانات بعد في هذه الفترة.')}</div>`;
    }
    const maxVal = maxOverride != null ? Math.max(1, Number(maxOverride)) : Math.max(1, ...rows.map((r) => Number(r.value || 0)));
    const total = rows.reduce((acc, r) => acc + Number(r.value || 0), 0);
    return `<div class="owner-bar-list">${rows
      .map((r) => {
        const val = Number(r.value || 0);
        const pct = total > 0 ? Math.round((val / total) * 100) : 0;
        const barW = Math.max(val > 0 ? 4 : 0, Math.min(100, Math.round((val / maxVal) * 100)));
        const tone = r.tone ? ` tone-${r.tone}` : '';
        return `
          <div class="owner-bar-row${tone}">
            <div class="owner-bar-top">
              <div class="owner-bar-label">
                <strong>${escapeHtml(r.label)}</strong>
                ${r.sub ? `<span class="owner-bar-sub">${escapeHtml(r.sub)}</span>` : ''}
              </div>
              <div class="owner-bar-val">${escapeHtml(r.displayVal != null ? r.displayVal : `${val} (${pct}%)`)}</div>
            </div>
            <div class="owner-bar-track"><div class="owner-bar-fill" style="width:${barW}%"></div></div>
          </div>
        `;
      })
      .join('')}</div>`;
  }

  // Reusable Dual Split Comparison Bar (e.g., New vs Returning, Light vs Dark)
  function renderSplitBar(leftLabel, leftVal, rightLabel, rightVal) {
    const l = Number(leftVal || 0);
    const r = Number(rightVal || 0);
    const tot = l + r;
    const lPct = tot > 0 ? Math.round((l / tot) * 100) : 50;
    const rPct = tot > 0 ? 100 - lPct : 50;
    return `
      <div class="owner-split-wrap">
        <div class="owner-split-labels">
          <span><strong>${escapeHtml(leftLabel)}:</strong> ${l} (${tot > 0 ? lPct : 0}%)</span>
          <span><strong>${escapeHtml(rightLabel)}:</strong> ${r} (${tot > 0 ? rPct : 0}%)</span>
        </div>
        <div class="owner-split-bar">
          <div class="owner-split-left" style="width:${tot > 0 ? lPct : 50}%"></div>
          <div class="owner-split-right" style="width:${tot > 0 ? rPct : 50}%"></div>
        </div>
      </div>
    `;
  }

  // TAB 1: Overview, Daily Chart, 24h Peak Hours, Retention & Session Durations
  function renderOverviewTab(data) {
    if (!modalEl.panelOverview) return;
    const daily = Array.isArray(data.daily_series) ? data.daily_series : [];
    const hourly = Array.isArray(data.hourly_heatmap) ? data.hourly_heatmap : [];
    const buckets = Array.isArray(data.duration_buckets) ? data.duration_buckets : [];

    // Daily chart values
    const metricKey = activeDailyMetric;
    const maxDayVal = Math.max(1, ...daily.map((d) => Number(d[metricKey] || 0)));
    const dailyBarsHtml = daily
      .map((d) => {
        const v = Number(d[metricKey] || 0);
        const h = Math.max(v > 0 ? 8 : 2, Math.round((v / maxDayVal) * 100));
        const isPeak = v > 0 && v === maxDayVal;
        const valText = metricKey === 'minutes' ? v.toFixed(0) : String(v);
        const tip = `${d.date}: ${d.visits} زيارة · ${d.unique_visitors} فريد · ${Number(d.minutes || 0).toFixed(1)} دقيقة`;
        return `
          <div class="owner-vbar-col${isPeak ? ' is-peak' : ''}" title="${escapeHtml(tip)}">
            <span class="owner-vbar-num">${v > 0 ? valText : ''}</span>
            <div class="owner-vbar-rail"><div class="owner-vbar-fill" style="height:${h}%"></div></div>
            <span class="owner-vbar-lbl" dir="ltr">${escapeHtml(d.label)}</span>
          </div>
        `;
      })
      .join('');

    // 24h Cairo peak hours
    const maxHrVal = Math.max(1, ...hourly.map((h) => Number(h.visits || 0)));
    let peakHr = null;
    hourly.forEach((h) => {
      if (!peakHr || Number(h.visits || 0) > Number(peakHr.visits || 0)) peakHr = h;
    });
    const sumPeriod = (from, to) =>
      hourly.filter((h) => h.hour >= from && h.hour < to).reduce((acc, h) => acc + Number(h.visits || 0), 0);
    const pFajr = sumPeriod(0, 6);
    const pMorning = sumPeriod(6, 12);
    const pNoon = sumPeriod(12, 18);
    const pNight = sumPeriod(18, 24);

    const hourlyHtml = hourly
      .map((h) => {
        const v = Number(h.visits || 0);
        const ratio = v / maxHrVal;
        const lvl = v === 0 ? 0 : ratio < 0.25 ? 1 : ratio < 0.5 ? 2 : ratio < 0.8 ? 3 : 4;
        const tip = `الساعة ${formatHourLabel(h.hour)} (${String(h.hour).padStart(2, '0')}:00): ${v} زيارة · ${Number(h.minutes || 0).toFixed(1)} دقيقة`;
        return `
          <div class="owner-heat-cell heat-l${lvl}" title="${escapeHtml(tip)}">
            <span class="owner-heat-val">${v}</span>
            <span class="owner-heat-hr">${String(h.hour).padStart(2, '0')}</span>
          </div>
        `;
      })
      .join('');

    const peakTodayTime = data.peak_concurrent_today_at ? formatDateTimeAr(data.peak_concurrent_today_at) : '—';
    const peakAllTime = data.peak_concurrent_all_at ? formatDateTimeAr(data.peak_concurrent_all_at) : '—';
    const rangeBannerLabels = {
      today: 'اليوم فقط (توقيت القاهرة)',
      '7d': 'آخر 7 أيام تقويمية فقط',
      '30d': 'آخر 30 يوماً تقويمياً فقط'
    };
    const rangeNoticeHtml = activeRange !== 'all'
      ? `
        <div class="owner-fb-intel-chip" style="margin-bottom:12px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
          <span>📅 الفلتر النشط حالياً: <strong>${escapeHtml(rangeBannerLabels[activeRange] || activeRange)}</strong> — الإجمالي التراكمي لكل الوقت محفوظ بالكامل: <strong>${data.all_time_unique_visitors ?? data.unique_visitors ?? 0}</strong> طالب و <strong>${data.all_time_visits ?? data.total_visits ?? 0}</strong> زيارة</span>
          <button type="button" class="btn-sm btn-primary" data-jump-range-all="1">عرض كل الوقت (التراكمي) ←</button>
        </div>
      `
      : '';

    modalEl.panelOverview.innerHTML = `
      ${rangeNoticeHtml}
      <div class="owner-kpi-grid owner-kpi-grid-6">
        <div class="owner-kpi-card kpi-live">
          <span class="owner-kpi-label"><span class="live-pulse-dot"></span> متصلون الآن</span>
          <strong class="owner-kpi-val">${data.live_online_now ?? 0}</strong>
          <span class="owner-kpi-sub">طلاب فريدون · تبويبات: ${data.live_tabs_now ?? data.live_online_now ?? 0}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">أعلى ذروة متزامنة</span>
          <strong class="owner-kpi-val">${data.peak_concurrent_all ?? 0}</strong>
          <span class="owner-kpi-sub">اليوم: ${data.peak_concurrent_today ?? 0} · الكلي: ${escapeHtml(peakAllTime)}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">إجمالي الزيارات</span>
          <strong class="owner-kpi-val">${data.total_visits ?? 0}</strong>
          <span class="owner-kpi-sub">اليوم: ${data.today_visits ?? 0}${activeRange !== 'all' ? ` · الكلي: ${data.all_time_visits ?? 0}` : ' زيارة'}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">الزوار الفريدين</span>
          <strong class="owner-kpi-val">${data.unique_visitors ?? 0}</strong>
          <span class="owner-kpi-sub">اليوم: ${data.today_unique ?? 0} · متفاعلون فعلياً: ${data.all_time_engaged_visitors ?? data.unique_visitors ?? 0}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">إجمالي وقت المذاكرة</span>
          <strong class="owner-kpi-val">${Number(data.total_minutes || 0).toFixed(1)}</strong>
          <span class="owner-kpi-sub">دقيقة · المتوسط: ${Number(data.avg_minutes || 0).toFixed(1)} د/جلسة</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">أطول جلسة متواصلة</span>
          <strong class="owner-kpi-val">${Number(data.longest_session_minutes || 0).toFixed(1)}</strong>
          <span class="owner-kpi-sub">دقيقة · وقت اليوم: ${Number(data.today_minutes || 0).toFixed(1)} د</span>
        </div>
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <div class="owner-sec-head-row">
            <h4>الزيارات والدقائق اليومية (آخر ${daily.length} يوماً)</h4>
            <div class="owner-mini-pills" id="ownerDailyMetricGroup">
              <button class="chip-btn ${metricKey === 'visits' ? 'active' : ''}" data-daily-metric="visits" type="button">الزيارات</button>
              <button class="chip-btn ${metricKey === 'minutes' ? 'active' : ''}" data-daily-metric="minutes" type="button">الدقائق</button>
              <button class="chip-btn ${metricKey === 'unique_visitors' ? 'active' : ''}" data-daily-metric="unique_visitors" type="button">الفريدين</button>
            </div>
          </div>
          <div class="owner-vbar-chart">${dailyBarsHtml}</div>
        </div>

        <div class="owner-section-box">
          <h4>الزوار الجدد مقابل العائدين ومعدل الرجوع</h4>
          ${renderSplitBar('دخلوا لأول مرة في الفترة', data.new_visitors ?? 0, 'زوار عائدون (أكثر من يوم)', data.returning_visitors ?? 0)}
          <div class="owner-stat-strip">
            <div class="owner-mini-stat">
              <span>نسبة الرجوع تاني يوم (D+1)</span>
              <strong>${Number(data.next_day_retention_pct || 0).toFixed(1)}%</strong>
            </div>
            <div class="owner-mini-stat">
              <span>نسبة العودة لأكتر من يوم</span>
              <strong>${Number(data.multi_day_return_pct || 0).toFixed(1)}%</strong>
            </div>
            <div class="owner-mini-stat">
              <span>ذروة اليوم</span>
              <strong>${data.peak_concurrent_today ?? 0} (${escapeHtml(peakTodayTime)})</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <div class="owner-sec-head-row">
            <h4>خريطة ساعات الذروة (24 ساعة · توقيت القاهرة)</h4>
            <span class="owner-row-meta">${peakHr && peakHr.visits > 0 ? `أعلى ساعة: ${formatHourLabel(peakHr.hour)} (${peakHr.visits} زيارة)` : 'بانتظار البيانات'}</span>
          </div>
          <div class="owner-heat-grid" dir="ltr">${hourlyHtml}</div>
          <div class="owner-period-row">
            <span>🌙 الفجر (12–6 ص): <strong>${pFajr}</strong></span>
            <span>☀️ الصبح (6–12 م): <strong>${pMorning}</strong></span>
            <span>🌤 الظهيرة (12–6 م): <strong>${pNoon}</strong></span>
            <span>🌃 المساء (6–12 ص): <strong>${pNight}</strong></span>
          </div>
        </div>

        <div class="owner-section-box">
          <h4>توزيع مدد جلسات المذاكرة</h4>
          ${renderBarList(
            buckets.map((b) => ({ label: b.label, value: b.count })),
            'لا توجد جلسات مسجلة في هذه الفترة.'
          )}
        </div>
      </div>
    `;
  }

  // TAB 2: Detailed Live Presence & Real-Time Activity Stream (Last 20 Events)
  function describeEventAr(ev) {
    const subj = SUBJECT_SHORT[ev.subject] || ev.subject || '';
    const lec = ev.lecture_label || '';
    const item = ev.item_label || '';
    switch (ev.event_type) {
      case 'mcq_answer':
        return {
          icon: ev.is_correct ? '✅' : '❌',
          tone: ev.is_correct ? 'good' : 'bad',
          title: ev.is_correct ? `إجابة صحيحة في ${subj}` : `إجابة خاطئة في ${subj}`,
          detail: [lec, item].filter(Boolean).join(' · ')
        };
      case 'mcq_hint':
        return {
          icon: '💡',
          tone: 'warn',
          title: `فتح تلميح في ${subj}`,
          detail: [lec, item].filter(Boolean).join(' · ')
        };
      case 'mcq_explain':
        return {
          icon: '📖',
          tone: 'info',
          title: `فتح شرح السؤال في ${subj} (${ev.is_correct === false ? 'بعد غلط' : ev.is_correct === true ? 'بعد صح' : 'توضيح'})`,
          detail: [lec, item].filter(Boolean).join(' · ')
        };
      case 'lecture_complete':
        return {
          icon: '🏆',
          tone: 'good',
          title: `أنهى محاضرة كاملة في ${subj} بنتيجة ${ev.score_num ?? 0} / ${ev.score_total ?? 0}`,
          detail: lec || item
        };
      case 'pdf_view':
        return {
          icon: '📄',
          tone: 'info',
          title: `فتح ملف PDF في ${subj}`,
          detail: item || lec
        };
      case 'pdf_download':
        return {
          icon: '⬇️',
          tone: 'info',
          title: `حمّل ملف PDF في ${subj}`,
          detail: item || lec
        };
      case 'audio_play':
        return {
          icon: '🎧',
          tone: 'info',
          title: `شغّل ريكورد محاضرة في ${subj}`,
          detail: item || lec
        };
      case 'audio_download':
        return {
          icon: '📥',
          tone: 'info',
          title: `حمّل ريكورد محاضرة في ${subj}`,
          detail: item || lec
        };
      case 'problem_explain':
        return {
          icon: '🧮',
          tone: 'warn',
          title: `فتح شرح حل مسألة في ${subj}`,
          detail: [lec, item].filter(Boolean).join(' · ')
        };
      case 'topic_explain':
        return {
          icon: '🔍',
          tone: 'warn',
          title: `فتح شرح توبك تفصيلي في ${subj}`,
          detail: [lec, item].filter(Boolean).join(' · ')
        };
      case 'subject_open':
        return {
          icon: '📂',
          tone: 'neutral',
          title: `دخل مادة ${subj || item}`,
          detail: item && item !== subj ? item : ''
        };
      case 'lecture_view':
        return {
          icon: '📚',
          tone: 'neutral',
          title: `فتح محاضرة في ${subj}`,
          detail: lec || item
        };
      case 'section_view':
        return {
          icon: '🧭',
          tone: 'neutral',
          title: `دخل قسم ${SECTION_LABELS[ev.section] || ev.section} (${subj})`,
          detail: lec
        };
      case 'question_copy':
        return {
          icon: '📋',
          tone: 'neutral',
          title: `نسخ سؤال أو مسألة في ${subj}`,
          detail: [lec, item].filter(Boolean).join(' · ')
        };
      case 'chat_open':
        return {
          icon: '💬',
          tone: 'info',
          title: 'فتح نافذة الشات المشفّر / البلاغات',
          detail: subj && ev.subject !== 'home' ? `من داخل ${subj}` : ''
        };
      case 'schedule_view':
        return {
          icon: '📅',
          tone: 'neutral',
          title: 'فتح جدول الامتحانات النهائية',
          detail: ''
        };
      case 'quran_play':
        return {
          icon: '📖',
          tone: 'info',
          title: 'شغّل تلاوة قرآنية',
          detail: item || lec
        };
      default:
        return {
          icon: '•',
          tone: 'neutral',
          title: ev.event_type,
          detail: [subj, lec, item].filter(Boolean).join(' · ')
        };
    }
  }

  function renderLiveTab(data) {
    if (!modalEl.panelLive) return;
    const liveList = Array.isArray(data.live_sessions) ? data.live_sessions : [];
    const events = Array.isArray(data.recent_events) ? data.recent_events : [];

    const liveHtml = !liveList.length
      ? '<div class="owner-empty">لا يوجد طلاب متصلون حالياً في آخر 75 ثانية.</div>'
      : liveList
          .map((s) => {
            const subj = SUBJECT_LABELS[s.subject] || s.subject;
            const sec = SECTION_LABELS[s.section] || s.section || '';
            const os = OS_LABELS[s.os_family] || DEVICE_LABELS[s.device] || s.device;
            const br = BROWSER_LABELS[s.browser_family] || s.browser_family || '';
            const ref = REFERRER_LABELS[s.referrer_source] || s.referrer_source || '';
            const themeLbl = s.theme_pref === 'dark' ? 'ليلي' : 'نهاري';
            const viewLbl = s.view_mode_pref === 'all' ? 'كل الأسئلة' : 'سؤال بسؤال';
            const locParts = [s.lecture, sec && s.section !== 'home' ? sec : '', s.item].filter(Boolean);
            const tag = s.visitor_tag || '—';
            const visitType = s.is_returning ? `عائد · ${s.total_visits} زيارة` : 'زائر جديد';
            const studyBits = [
              `الجلسة: ${formatMinutesAr(s.minutes)}`,
              `الإجمالي: ${formatMinutesAr(s.total_minutes_all_time)}`
            ];
            if (Number(s.solved_questions || 0) > 0) {
              studyBits.push(`حل ${s.solved_questions} سؤال (${Number(s.accuracy_pct || 0).toFixed(0)}%)`);
            }
            if (Number(s.pdf_views || 0) > 0) {
              studyBits.push(`PDF: ${s.pdf_views}`);
            }
            const quranLiveChip = s.quran_is_playing
              ? `<span class="owner-quran-live-pill is-playing">📖 يشغّل القرآن الآن · ${escapeHtml([s.quran_reciter, s.quran_surah].filter(Boolean).join(' — '))}</span>`
              : s.quran_has_listened && Number(s.quran_seconds || 0) > 0
                ? `<span class="owner-quran-live-pill">📖 القرآن: ${escapeHtml(formatDurationSecAr(s.quran_seconds))}${s.quran_surah ? ` · ${escapeHtml(s.quran_surah)}` : ''}</span>`
                : '';
            return `
              <div class="owner-row-item owner-live-rich-item">
                <div class="owner-row-main">
                  <div class="owner-visitor-head-line">
                    <button class="owner-visitor-tag-btn" type="button" data-inspect-visitor="${escapeHtml(s.visitor_id || '')}" title="عرض ملف هذا المستخدم بالكامل">👤 #${escapeHtml(tag)}</button>
                    ${s.known_name ? `<strong class="owner-visitor-known-name">${escapeHtml(s.known_name)}</strong>` : ''}
                    <span class="owner-mini-tag">${escapeHtml(visitType)}</span>
                    ${s.is_blocked ? '<span class="owner-live-chip chip-danger">محظور</span>' : ''}
                  </div>
                  <strong>${escapeHtml(subj)} ${locParts.length ? `· ${escapeHtml(locParts.join(' · '))}` : ''}</strong>
                  ${quranLiveChip}
                  <span class="owner-row-meta">${escapeHtml(os)} · ${escapeHtml(br)} · ${escapeHtml(ref)} · ${themeLbl} · ${viewLbl}</span>
                  <span class="owner-row-meta owner-study-meta">${escapeHtml(studyBits.join(' · '))}</span>
                </div>
                <span class="owner-live-chip is-live">${formatAgoAr(s.seconds_ago)}</span>
              </div>
            `;
          })
          .join('');

    const eventsHtml = !events.length
      ? '<div class="owner-empty">سيظهر هنا سجل النشاط المباشر فور تفاعل الطلاب مع الأسئلة والملفات.</div>'
      : events
          .map((ev) => {
            const d = describeEventAr(ev);
            return `
              <div class="owner-row-item owner-ev-item ev-${d.tone}">
                <div class="owner-row-main">
                  <div class="owner-ev-title-line">
                    ${ev.visitor_id ? `<button class="owner-visitor-tag-btn is-compact" type="button" data-inspect-visitor="${escapeHtml(ev.visitor_id)}" title="عرض ملف هذا المستخدم">#${escapeHtml(ev.visitor_tag || '—')}</button>` : ''}
                    <strong>${d.icon} ${escapeHtml(d.title)}</strong>
                  </div>
                  ${d.detail ? `<span class="owner-row-meta">${escapeHtml(d.detail)}</span>` : ''}
                </div>
                <span class="owner-live-chip">${formatAgoAr(ev.seconds_ago)}</span>
              </div>
            `;
          })
          .join('');

    modalEl.panelLive.innerHTML = `
      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>المتصلون الآن بالتفصيل (${liveList.length})</h4>
          <div class="owner-list">${liveHtml}</div>
        </div>
        <div class="owner-section-box">
          <h4>سجل الأحداث المباشر (آخر 25 نشاطاً)</h4>
          <div class="owner-list">${eventsHtml}</div>
        </div>
      </div>
    `;
  }

  // TAB 3: Detailed Visitors / Users Directory & Study Profiles
  function renderVisitorsTab(data) {
    if (!modalEl.visitorsList) return;
    const rawList = Array.isArray(data.visitors_profiles) ? data.visitors_profiles : [];
    const q = visitorSearchQuery.trim().toLowerCase();

    let list = rawList.filter((v) => {
      if (activeVisitorFilter === 'online' && !v.is_online_now) return false;
      if (activeVisitorFilter === 'quran' && !v.quran_has_listened && !v.quran_is_playing) return false;
      if (activeVisitorFilter === 'returning' && Number(v.total_visits || 0) <= 1) return false;
      if (activeVisitorFilter === 'feedback' && Number(v.feedback_count || 0) <= 0) return false;
      if (activeVisitorFilter === 'blocked' && !v.is_blocked) return false;
      if (q) {
        const hay = [
          v.visitor_tag,
          `#${v.visitor_tag}`,
          v.known_name,
          v.quran_reciter,
          v.quran_surah,
          OS_LABELS[v.os_family] || v.os_family,
          BROWSER_LABELS[v.browser_family] || v.browser_family,
          REFERRER_LABELS[v.referrer_source] || v.referrer_source,
          DEVICE_LABELS[v.device_type] || v.device_type,
          SUBJECT_LABELS[v.last_subject] || v.last_subject,
          ...(Array.isArray(v.subjects_studied) ? v.subjects_studied.map((s) => `${s} ${SUBJECT_LABELS[s] || ''}`) : [])
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = list.slice().sort((a, b) => {
      if (activeVisitorSort === 'minutes') return Number(b.total_minutes || 0) - Number(a.total_minutes || 0);
      if (activeVisitorSort === 'quran') return Number(b.quran_seconds || 0) - Number(a.quran_seconds || 0);
      if (activeVisitorSort === 'solved') return Number(b.solved_questions || 0) - Number(a.solved_questions || 0);
      if (activeVisitorSort === 'visits') return Number(b.total_visits || 0) - Number(a.total_visits || 0);
      return Number(a.seconds_ago ?? 99999999) - Number(b.seconds_ago ?? 99999999);
    });

    const shownList = list.slice(0, visitorsVisibleLimit);
    const remainingCount = Math.max(0, list.length - shownList.length);

    if (modalEl.visitorsCountNote) {
      const allTimeTotal = Number(data.all_time_unique_visitors || rawList.length);
      modalEl.visitorsCountNote.textContent = `عرض ${shownList.length} من ${list.length} مستخدم مطابق (إجمالي المسجلين بالمنصة: ${allTimeTotal} طالب بالكامل — لا يتم حذف أي طالب) — اضغط على أي مستخدم لفتح ملفه الكامل.`;
    }

    if (!list.length) {
      modalEl.visitorsList.innerHTML = `<div class="owner-empty">${
        rawList.length ? 'لا يوجد مستخدمون مطابقون للبحث أو الفلتر الحالي.' : 'لا يوجد زوار مسجلون في هذه الفترة بعد.'
      }</div>`;
      return;
    }

    const cardsHtml = shownList
      .map((v) => {
        const tag = v.visitor_tag || '—';
        const os = OS_LABELS[v.os_family] || v.os_family || '—';
        const br = BROWSER_LABELS[v.browser_family] || v.browser_family || '—';
        const dev = DEVICE_LABELS[v.device_type] || v.device_type || '—';
        const ref = REFERRER_LABELS[v.referrer_source] || v.referrer_source || '—';
        const themeLbl = v.theme_pref === 'dark' ? 'ليلي' : 'نهاري';
        const viewLbl = v.view_mode_pref === 'all' ? 'كل الأسئلة' : 'سؤال بسؤال';
        const lastLoc = [
          SUBJECT_SHORT[v.last_subject] || v.last_subject || 'الرئيسية',
          v.last_lecture,
          v.last_section && v.last_section !== 'home' ? (SECTION_LABELS[v.last_section] || v.last_section) : ''
        ]
          .filter(Boolean)
          .join(' · ');
        const subjs = Array.isArray(v.subjects_studied) && v.subjects_studied.length
          ? v.subjects_studied.map((s) => `<span class="owner-mini-tag">${escapeHtml(SUBJECT_SHORT[s] || s)}</span>`).join('')
          : '<span class="owner-row-meta">الرئيسية فقط</span>';

        return `
          <article class="owner-visitor-card ${v.is_online_now ? 'is-online' : ''} ${v.is_blocked ? 'is-blocked' : ''}">
            <div class="owner-visitor-card-top">
              <div class="owner-visitor-head-line">
                <button class="owner-visitor-tag-btn" type="button" data-inspect-visitor="${escapeHtml(v.visitor_id)}" title="افتح الملف الكامل">👤 طالب #${escapeHtml(tag)}</button>
                ${v.known_name ? `<strong class="owner-visitor-known-name">${escapeHtml(v.known_name)}</strong>` : ''}
                ${v.is_online_now ? '<span class="owner-live-chip is-live">● متصل الآن</span>' : `<span class="owner-live-chip">آخر ظهور ${escapeHtml(formatAgoAr(v.seconds_ago))}</span>`}
                ${v.is_blocked ? '<span class="owner-live-chip chip-danger">🚫 محظور من البلاغات</span>' : ''}
              </div>
              <span class="owner-row-meta">أول زيارة: ${escapeHtml(formatDateTimeAr(v.first_seen))}</span>
            </div>

            <div class="owner-visitor-kpis">
              <div class="owner-visitor-kpi"><span>الزيارات</span><strong>${v.total_visits} <small>(${v.active_days} ي)</small></strong></div>
              <div class="owner-visitor-kpi"><span>وقت المذاكرة</span><strong>${formatMinutesAr(v.total_minutes)}</strong></div>
              <div class="owner-visitor-kpi"><span>الأسئلة المحلولة</span><strong>${v.solved_questions} ${v.solved_questions > 0 ? `<small>(${Number(v.accuracy_pct || 0).toFixed(0)}%)</small>` : ''}</strong></div>
              <div class="owner-visitor-kpi"><span>ملفات PDF</span><strong>${v.pdf_views} عرض · ${v.pdf_downloads} تحميل</strong></div>
              <div class="owner-visitor-kpi"><span>تلميحات / شروحات</span><strong>${v.hints_opened} / ${v.explains_opened}</strong></div>
              <div class="owner-visitor-kpi"><span>محادثات مشفّرة</span><strong>${v.feedback_count}</strong></div>
            </div>

            <div class="owner-fb-intel-grid">
              <div class="owner-fb-intel-chip"><span>الجهاز والنظام:</span> <strong>${escapeHtml(dev)} · ${escapeHtml(os)} · ${escapeHtml(br)}</strong></div>
              <div class="owner-fb-intel-chip"><span>المصدر والتفضيل:</span> <strong>${escapeHtml(ref)} · ${themeLbl} · ${viewLbl}</strong></div>
              <div class="owner-fb-intel-chip"><span>آخر مكان:</span> <strong>${escapeHtml(lastLoc)}</strong></div>
              <div class="owner-fb-intel-chip ${v.quran_is_playing ? 'owner-quran-chip-live' : ''}"><span>📖 مشغّل القرآن:</span> <strong>${
                v.quran_is_playing
                  ? `▶ يشغّل الآن (${formatDurationSecAr(v.quran_seconds)}) · ${escapeHtml([v.quran_reciter, v.quran_surah].filter(Boolean).join(' — '))}`
                  : v.quran_has_listened
                    ? `استمع ${formatDurationSecAr(v.quran_seconds)} · ${escapeHtml([v.quran_reciter, v.quran_surah].filter(Boolean).join(' — '))}`
                    : 'لم يشغّله بعد'
              }</strong></div>
            </div>

            <div class="owner-visitor-card-foot">
              <div class="owner-visitor-subjects">
                <span class="owner-row-meta">المواد:</span>
                ${subjs}
              </div>
              <div class="owner-fb-actions">
                <button class="btn-sm btn-primary" type="button" data-inspect-visitor="${escapeHtml(v.visitor_id)}">👤 فتح الملف والسجل ←</button>
                <button class="btn-sm btn-outline ${v.is_blocked ? '' : 'owner-fb-del'}" type="button" data-toggle-block-visitor="${escapeHtml(v.visitor_id)}" data-block-state="${v.is_blocked ? '0' : '1'}">${v.is_blocked ? '✓ فك الحظر' : '🚫 حظر البلاغات'}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const loadMoreHtml = remainingCount > 0
      ? `
        <div class="owner-fb-actions" style="justify-content:center; padding:12px 0 4px;">
          <button class="btn-sm btn-primary" type="button" data-visitors-more="60">عرض المزيد (+${Math.min(60, remainingCount)} من أصل ${remainingCount} متبقٍ)</button>
          <button class="btn-sm btn-outline" type="button" data-visitors-more="all">عرض كل الـ ${list.length} طالب</button>
        </div>
      `
      : '';

    modalEl.visitorsList.innerHTML = cardsHtml + loadMoreHtml;
  }

  function stopVisitorDrawerPoll() {
    if (visitorDrawerPollTimer) {
      clearInterval(visitorDrawerPollTimer);
      visitorDrawerPollTimer = null;
    }
  }

  function startVisitorDrawerPoll() {
    stopVisitorDrawerPoll();
    visitorDrawerPollTimer = setInterval(() => {
      if (
        activeInspectVisitorId &&
        activeOwnerToken &&
        modalEl.visitorDrawerBackdrop &&
        !modalEl.visitorDrawerBackdrop.classList.contains('hidden')
      ) {
        refreshOpenVisitorProfile(true);
      }
    }, 5000);
  }

  function closeVisitorDrawer() {
    stopVisitorDrawerPoll();
    activeInspectVisitorId = null;
    activeDrawerData = null;
    activeDrawerSessionFilter = 'all';
    activeDrawerEventFilter = 'all';
    activeDrawerSearch = '';
    drawerLastMaxEventId = 0;
    if (modalEl.visitorDrawerBackdrop) modalEl.visitorDrawerBackdrop.classList.add('hidden');
  }

  function formatClockOnlyAr(iso) {
    if (!iso) return '—';
    try {
      const dt = new Date(iso);
      return dt.toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function formatDayGroupAr(iso) {
    if (!iso) return 'غير محدد';
    try {
      const dt = new Date(iso);
      const now = new Date();
      const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      if (sameDay(dt, now)) return 'اليوم';
      const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      if (sameDay(dt, yest)) return 'أمس';
      return dt.toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short' });
    } catch (_) {
      return '';
    }
  }

  function formatDurationSecAr(totalSecs) {
    const s = Math.max(0, Math.round(Number(totalSecs || 0)));
    if (s <= 0) return '0 ثانية';
    if (s < 60) return `${s} ثانية`;
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (hrs > 0) {
      return mins > 0 ? `${hrs} س و${mins} د` : `${hrs} ساعة`;
    }
    return rem > 0 ? `${mins} د و${rem} ث` : `${mins} دقيقة`;
  }

  function matchesDrawerEventFilter(ev, filterKey) {
    const t = ev.event_type || '';
    if (filterKey === 'all') return true;
    if (filterKey === 'answers') return t === 'mcq_answer' || t === 'lecture_complete';
    if (filterKey === 'wrong') return t === 'mcq_answer' && ev.is_correct === false;
    if (filterKey === 'media') return t === 'pdf_view' || t === 'pdf_download' || t === 'audio_play' || t === 'audio_download' || t === 'quran_play';
    if (filterKey === 'study') return t === 'mcq_hint' || t === 'mcq_explain' || t === 'topic_explain' || t === 'problem_explain' || t === 'question_copy';
    if (filterKey === 'nav') return t === 'subject_open' || t === 'lecture_view' || t === 'section_view' || t === 'chat_open' || t === 'schedule_view';
    return true;
  }

  function buildDrawerTimelineHtml(events, prevMaxId) {
    const q = activeDrawerSearch.trim().toLowerCase();
    const filtered = events.filter((ev) => {
      if (activeDrawerSessionFilter !== 'all' && ev.session_id !== activeDrawerSessionFilter) return false;
      if (!matchesDrawerEventFilter(ev, activeDrawerEventFilter)) return false;
      if (!q) return true;
      const desc = describeEventAr(ev);
      const hay = [
        desc.title,
        desc.detail,
        ev.subject,
        SUBJECT_SHORT[ev.subject] || '',
        SUBJECT_LABELS[ev.subject] || '',
        ev.lecture_label || '',
        ev.item_label || ''
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      return {
        shownCount: 0,
        html: '<div class="owner-empty">لا توجد حركات مطابقة لهذا الفلتر حالياً. جرّب اختيار «الكل» أو إلغاء فلتر الجلسة.</div>'
      };
    }

    let lastDay = '';
    const parts = [];
    for (const ev of filtered) {
      const dayLbl = formatDayGroupAr(ev.created_at);
      if (dayLbl && dayLbl !== lastDay) {
        lastDay = dayLbl;
        parts.push(`<div class="owner-timeline-day-sep"><span>${escapeHtml(dayLbl)}</span></div>`);
      }
      const desc = describeEventAr(ev);
      const isFresh = prevMaxId > 0 && Number(ev.id || 0) > prevMaxId;
      const agoStr = ev.seconds_ago != null && ev.seconds_ago < 86400 ? formatAgoAr(ev.seconds_ago) : formatDateTimeAr(ev.created_at);
      const clkStr = formatClockOnlyAr(ev.created_at);
      parts.push(`
        <div class="owner-row-item owner-ev-item ev-${desc.tone} ${isFresh ? 'is-fresh-ev' : ''}">
          <div class="owner-row-main">
            <strong>${desc.icon} ${escapeHtml(desc.title)}</strong>
            ${desc.detail ? `<span class="owner-row-meta">${escapeHtml(desc.detail)}</span>` : ''}
          </div>
          <div class="owner-ev-time-col">
            <span class="owner-live-chip ${ev.seconds_ago != null && ev.seconds_ago <= 90 ? 'is-live' : ''}">${escapeHtml(agoStr)}</span>
            <span class="owner-ev-clock">${escapeHtml(clkStr)}</span>
          </div>
        </div>
      `);
    }
    return { shownCount: filtered.length, html: parts.join('') };
  }

  function renderDrawerTimelineOnly(prevMaxId = 0) {
    if (!activeDrawerData || !modalEl.visitorDrawerBody) return;
    const events = Array.isArray(activeDrawerData.recent_events) ? activeDrawerData.recent_events : [];
    const listEl = modalEl.visitorDrawerBody.querySelector('#drawerTimelineList');
    const noteEl = modalEl.visitorDrawerBody.querySelector('#drawerTimelineCountNote');
    const sessResetWrap = modalEl.visitorDrawerBody.querySelector('#drawerSessFilterNotice');
    if (!listEl) return;

    const prevScroll = listEl.scrollTop;
    const res = buildDrawerTimelineHtml(events, prevMaxId);
    listEl.innerHTML = res.html;
    listEl.scrollTop = prevScroll;

    if (noteEl) {
      const tot = Number(activeDrawerData.total_events || events.length);
      noteEl.textContent = `عرض ${res.shownCount} من أحدث ${events.length} حركة (الإجمالي الكلي: ${tot})`;
    }
    if (sessResetWrap) {
      if (activeDrawerSessionFilter !== 'all') {
        sessResetWrap.classList.remove('hidden');
      } else {
        sessResetWrap.classList.add('hidden');
      }
    }
    modalEl.visitorDrawerBody.querySelectorAll('[data-drawer-ev-filter]').forEach((b) => {
      b.classList.toggle('active', b.dataset.drawerEvFilter === activeDrawerEventFilter);
    });
    modalEl.visitorDrawerBody.querySelectorAll('[data-drawer-select-session]').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.drawerSelectSession === activeDrawerSessionFilter);
    });
  }

  function renderVisitorDrawer(d, isLiveSilentRefresh = false) {
    if (!modalEl.visitorDrawerBody) return;
    const prevMaxId = isLiveSilentRefresh ? drawerLastMaxEventId : 0;
    activeDrawerData = d;

    const events = Array.isArray(d.recent_events) ? d.recent_events : [];
    const maxIdNow = events.reduce((mx, e) => Math.max(mx, Number(e.id || 0)), 0);
    if (maxIdNow > drawerLastMaxEventId) drawerLastMaxEventId = maxIdNow;

    const tag = d.visitor_tag || '—';
    const titleParts = [`ملف المستخدم #${tag}`];
    if (d.known_name) titleParts.push(`· ${d.known_name}`);
    if (modalEl.visitorDrawerTitle) modalEl.visitorDrawerTitle.textContent = titleParts.join(' ');
    if (modalEl.visitorDrawerLivePill) {
      const clk = new Date().toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', second: '2-digit' });
      modalEl.visitorDrawerLivePill.textContent = d.is_online_now
        ? `● متصل الآن · آخر تحديث ${clk}`
        : `تحديث تلقائي كل 5ث · ${clk}`;
      modalEl.visitorDrawerLivePill.classList.toggle('is-live', Boolean(d.is_online_now));
    }

    // Preserve scroll positions and focused search input across 5-second live refreshes!
    const prevBodyScroll = modalEl.visitorDrawerBody.scrollTop;
    const prevSessEl = modalEl.visitorDrawerBody.querySelector('#drawerSessionsList');
    const prevTimeEl = modalEl.visitorDrawerBody.querySelector('#drawerTimelineList');
    const prevSessScroll = prevSessEl ? prevSessEl.scrollTop : 0;
    const prevTimeScroll = prevTimeEl ? prevTimeEl.scrollTop : 0;
    const searchWasFocused = document.activeElement && document.activeElement.id === 'drawerTimelineSearch';
    const selStart = searchWasFocused ? document.activeElement.selectionStart : null;
    const selEnd = searchWasFocused ? document.activeElement.selectionEnd : null;

    const os = OS_LABELS[d.os_family] || d.os_family || '—';
    const br = BROWSER_LABELS[d.browser_family] || d.browser_family || '—';
    const dev = DEVICE_LABELS[d.device_type] || d.device_type || '—';
    const ref = REFERRER_LABELS[d.referrer_source] || d.referrer_source || '—';
    const themeLbl = d.theme_pref === 'dark' ? 'الوضع الليلي' : 'الوضع النهاري';
    const viewLbl = d.view_mode_pref === 'all' ? 'كل الأسئلة معاً' : 'سؤال بسؤال';
    const lastLoc = [
      SUBJECT_LABELS[d.last_subject] || d.last_subject || 'الرئيسية',
      d.last_lecture,
      d.last_section && d.last_section !== 'home' ? (SECTION_LABELS[d.last_section] || d.last_section) : '',
      d.last_item
    ]
      .filter(Boolean)
      .join(' · ');

    const subjs = Array.isArray(d.subjects) ? d.subjects : [];
    const sessions = Array.isArray(d.recent_sessions) ? d.recent_sessions : [];
    const chats = Array.isArray(d.chat_threads) ? d.chat_threads : [];
    const qData = d.quran && typeof d.quran === 'object' ? d.quran : {};
    const qHasListened = Boolean(qData.has_listened);
    const qIsPlaying = Boolean(qData.is_playing_now);
    const qTotalSecs = Number(qData.total_seconds || 0);
    const qTotalPlays = Number(qData.total_plays || 0);
    const qReciters = Array.isArray(qData.by_reciter) ? qData.by_reciter : [];
    const qTracks = Array.isArray(qData.tracks) ? qData.tracks : [];

    const quranSectionHtml = !qHasListened
      ? `
        <div class="owner-section-box owner-quran-section">
          <div class="owner-sec-head-row">
            <h4>📖 مشغّل القرآن الكريم</h4>
            <span class="owner-live-chip">⚪ لم يشغّل القرآن بعد</span>
          </div>
          <div class="owner-empty">هذا الطالب لم يشغّل مشغّل القرآن الكريم حتى الآن.</div>
        </div>
      `
      : `
        <div class="owner-section-box owner-quran-section ${qIsPlaying ? 'is-live' : ''}">
          <div class="owner-sec-head-row">
            <h4>📖 مشغّل القرآن الكريم (حالة التشغيل والتفاصيل)</h4>
            <span class="owner-live-chip ${qIsPlaying ? 'is-live' : ''}">
              ${qIsPlaying ? '● يشغّل القرآن الآن' : `🎧 استمع من قبل · آخر تشغيل ${qData.last_played_ago != null ? escapeHtml(formatAgoAr(qData.last_played_ago)) : '—'}`}
            </span>
          </div>

          <div class="owner-drawer-env-grid owner-quran-summary-grid">
            <div class="owner-mini-stat">
              <span>حالة المشغّل</span>
              <strong>${qIsPlaying ? '▶ مشغّل الآن' : '⏸ متوقف حالياً'}</strong>
            </div>
            <div class="owner-mini-stat">
              <span>إجمالي مدة الاستماع</span>
              <strong>${escapeHtml(formatDurationSecAr(qTotalSecs))}</strong>
            </div>
            <div class="owner-mini-stat">
              <span>${qIsPlaying ? 'يستمع الآن للشيخ' : 'آخر شيخ استمع له'}</span>
              <strong>${escapeHtml(qData.current_reciter || '—')}</strong>
            </div>
            <div class="owner-mini-stat">
              <span>${qIsPlaying ? 'السورة الحالية' : 'آخر سورة شغّلها'}</span>
              <strong>${escapeHtml(qData.current_surah || '—')}</strong>
            </div>
          </div>

          ${qReciters.length ? `
            <div class="owner-quran-subblock">
              <div class="owner-quran-sublabel">التوزيع حسب الشيخ (${qReciters.length}) · إجمالي ${qTotalPlays} مرة تشغيل</div>
              <div class="owner-quran-reciters-grid">
                ${qReciters.map((r) => `
                  <div class="owner-quran-reciter-card ${r.is_playing_now ? 'is-live' : ''}">
                    <div class="owner-quran-reciter-top">
                      <strong>✦ ${escapeHtml(r.reciter_name || r.reciter_id || 'قارئ')}</strong>
                      ${r.is_playing_now ? '<span class="owner-live-chip is-live">▶ الآن</span>' : ''}
                    </div>
                    <span class="owner-row-meta">المدة: <strong>${escapeHtml(formatDurationSecAr(r.listened_seconds))}</strong> · ${r.surahs_count} سورة · ${r.play_count} تشغيل</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${qTracks.length ? `
            <div class="owner-quran-subblock">
              <div class="owner-quran-sublabel">السور التي شغّلها بالتفصيل (${qTracks.length})</div>
              <div class="owner-list owner-quran-tracks-list">
                ${qTracks.map((t) => `
                  <div class="owner-row-item ${t.is_playing_now ? 'owner-quran-track-live' : ''}">
                    <div class="owner-row-main">
                      <strong>${t.is_playing_now ? '▶ ' : '🎧 '}${escapeHtml(t.surah_title || t.track_id)}</strong>
                      <span class="owner-row-meta">${escapeHtml(t.reciter_name || '—')} · استمع ${escapeHtml(formatDurationSecAr(t.listened_seconds))} · ${t.play_count} مرة تشغيل</span>
                    </div>
                    <span class="owner-live-chip ${t.is_playing_now ? 'is-live' : ''}">${t.is_playing_now ? '● يشغّلها الآن' : escapeHtml(formatAgoAr(t.seconds_ago))}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

    // If active session filter is no longer present in sessions, reset cleanly
    if (activeDrawerSessionFilter !== 'all' && !sessions.some((s) => s.session_id === activeDrawerSessionFilter)) {
      activeDrawerSessionFilter = 'all';
    }

    const subjHtml = !subjs.length
      ? '<div class="owner-empty">لم يدخل أي مادة بعد (زار الشاشة الرئيسية فقط).</div>'
      : subjs
          .map(
            (s) => `
              <div class="owner-row-item">
                <div class="owner-row-main">
                  <strong>${escapeHtml(SUBJECT_LABELS[s.subject] || s.subject)}</strong>
                  <span class="owner-row-meta">${s.visits} زيارة · ${formatMinutesAr(s.minutes)} · حل ${s.solved} سؤال (${s.correct} صح · ${Number(s.accuracy_pct || 0).toFixed(0)}%) · PDF: ${s.pdf_views}${Number(s.audio_plays || 0) > 0 ? ` · 🎧 ${s.audio_plays}` : ''}</span>
                </div>
              </div>
            `
          )
          .join('');

    const sessHtml = !sessions.length
      ? '<div class="owner-empty">لا توجد جلسات مسجلة.</div>'
      : sessions
          .map((s) => {
            const loc = [SUBJECT_SHORT[s.subject] || s.subject, s.lecture, s.section && s.section !== 'home' ? (SECTION_LABELS[s.section] || s.section) : '', s.item].filter(Boolean).join(' · ');
            const isSel = activeDrawerSessionFilter === s.session_id;
            const visitedSubjs = Array.isArray(s.subjects_visited) ? s.subjects_visited : [];
            const subjPills = visitedSubjs.length
              ? visitedSubjs.map((code) => `<span class="owner-mini-tag">${escapeHtml(SUBJECT_SHORT[code] || code)}</span>`).join('')
              : '<span class="owner-mini-tag">الرئيسية</span>';

            const statBits = [];
            if (Number(s.solved_count || 0) > 0) {
              statBits.push(`✅ ${s.correct_count || 0} صح · ❌ ${s.wrong_count || 0} غلط`);
            }
            if (Number(s.pdf_views || 0) > 0) statBits.push(`📄 ${s.pdf_views} PDF`);
            if (Number(s.audio_plays || 0) > 0) statBits.push(`🎧 ${s.audio_plays} صوت`);
            if (Number(s.hints_opened || 0) > 0) statBits.push(`💡 ${s.hints_opened}`);
            if (Number(s.explains_opened || 0) > 0) statBits.push(`📖 ${s.explains_opened}`);
            statBits.push(`${Number(s.events_count || 0)} حركة`);

            const startDay = formatDayGroupAr(s.started_at);
            const startClk = formatClockOnlyAr(s.started_at);
            const endClk = formatClockOnlyAr(s.last_seen);
            const endDay = formatDayGroupAr(s.last_seen);
            const timeRange = startDay === endDay
              ? `${startDay} · ${startClk} ← ${endClk}`
              : `${startDay} ${startClk} ← ${endDay} ${endClk}`;

            return `
              <button type="button" class="owner-sess-card ${s.is_live ? 'is-live' : ''} ${isSel ? 'is-selected' : ''}" data-drawer-select-session="${escapeHtml(s.session_id || '')}" title="اضغط لعرض حركات هذه الجلسة فقط">
                <div class="owner-sess-card-top">
                  <div class="owner-sess-subjs">${subjPills}</div>
                  <span class="owner-live-chip ${s.is_live ? 'is-live' : ''}">${s.is_live ? '● جارية الآن' : escapeHtml(formatAgoAr(s.seconds_ago))}</span>
                </div>
                <strong class="owner-sess-loc">${escapeHtml(loc || 'الشاشة الرئيسية')}</strong>
                <div class="owner-sess-time-line">
                  <span>⏱ ${formatMinutesAr(s.minutes)} نشطة</span>
                  <span>· ${escapeHtml(timeRange)}</span>
                </div>
                <div class="owner-sess-stats-row">${escapeHtml(statBits.join(' · '))}</div>
                <div class="owner-row-meta">${escapeHtml(OS_LABELS[s.os_family] || s.os_family)} · ${escapeHtml(BROWSER_LABELS[s.browser_family] || s.browser_family)} · ${escapeHtml(REFERRER_LABELS[s.referrer_source] || s.referrer_source)}</div>
              </button>
            `;
          })
          .join('');

    const timelineRes = buildDrawerTimelineHtml(events, prevMaxId);
    const totalEventsAll = Number(d.total_events || events.length);

    const chatHtml = !chats.length
      ? '<div class="owner-empty">لا توجد محادثات مشفّرة من هذا المستخدم حتى الآن.</div>'
      : chats
          .map((c) => {
            const cat = CATEGORY_LABELS[c.category] || c.category;
            const subj = SUBJECT_SHORT[c.subject] || c.subject || 'الرئيسية';
            return `
              <div class="owner-row-item">
                <div class="owner-row-main">
                  <div class="owner-fb-meta-left">
                    <span class="owner-fb-cat cat-${escapeHtml(c.category)}">${escapeHtml(cat)}</span>
                    <strong>🔒 محادثة مشفّرة (${c.message_count || 0} رسالة)</strong>
                    ${Number(c.unread_for_admin || 0) > 0 ? `<span class="owner-live-chip chip-danger">${c.unread_for_admin} غير مقروءة</span>` : ''}
                  </div>
                  <span class="owner-row-meta">${escapeHtml(subj)}${c.lecture_label ? ` · ${escapeHtml(c.lecture_label)}` : ''} · آخر رسالة ${escapeHtml(formatDateTimeAr(c.last_message_at || c.created_at))}</span>
                </div>
                <button class="btn-sm btn-primary" type="button" data-drawer-jump-chat="${escapeHtml(c.id)}">💬 افتح الشات المشفّر ←</button>
              </div>
            `;
          })
          .join('');

    modalEl.visitorDrawerBody.innerHTML = `
      <div class="owner-drawer-status-bar">
        <div class="owner-visitor-head-line">
          ${d.is_online_now ? '<span class="owner-live-chip is-live">● متصل على المنصة الآن</span>' : `<span class="owner-live-chip">آخر نشاط ${d.seconds_ago != null ? escapeHtml(formatAgoAr(d.seconds_ago)) : '—'}</span>`}
          ${d.is_blocked ? '<span class="owner-live-chip chip-danger">🚫 محظور من إرسال البلاغات</span>' : ''}
        </div>
        <button class="btn-sm btn-outline ${d.is_blocked ? '' : 'owner-fb-del'}" type="button" data-toggle-block-visitor="${escapeHtml(d.visitor_id)}" data-block-state="${d.is_blocked ? '0' : '1'}">${d.is_blocked ? '✓ فك الحظر عن هذا المستخدم' : '🚫 حظر هذا المستخدم من البلاغات'}</button>
      </div>

      <div class="owner-kpi-grid owner-kpi-grid-4">
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">إجمالي الجلسات</span>
          <strong class="owner-kpi-val">${d.total_visits}</strong>
          <span class="owner-kpi-sub">على مدار ${d.active_days} يوم مختلف</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">وقت المذاكرة الفعلي</span>
          <strong class="owner-kpi-val">${formatMinutesAr(d.total_minutes)}</strong>
          <span class="owner-kpi-sub">متوسط ${formatMinutesAr(d.avg_minutes)} · أطول ${formatMinutesAr(d.longest_minutes)}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">بنك الأسئلة</span>
          <strong class="owner-kpi-val">${d.solved_questions}</strong>
          <span class="owner-kpi-sub">دقة ${Number(d.accuracy_pct || 0).toFixed(1)}% · ${d.correct_questions} صح / ${d.wrong_questions} غلط</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">الملفات والصوتيات</span>
          <strong class="owner-kpi-val">${d.pdf_views} / ${d.pdf_downloads}</strong>
          <span class="owner-kpi-sub">PDF · 🎧 ${d.audio_plays || 0} محاضرة · 📖 ${qHasListened ? formatDurationSecAr(qTotalSecs) : '0 ث'}</span>
        </div>
      </div>

      ${quranSectionHtml}

      ${(() => {
        const exList = Array.isArray(d.exam_attempts) ? d.exam_attempts : [];
        if (!exList.length) return '';
        return `
          <div class="owner-section-box owner-exams-drawer-section">
            <div class="owner-sec-head-row">
              <h4>📝 سجل الامتحانات الشاملة (${exList.length})</h4>
              <span class="owner-live-chip">أعلى درجة: ${Math.max(...exList.map((x) => Number(x.total_score || 0)))} / ${exList[0].max_score || 60}</span>
            </div>
            <div class="owner-list">
              ${exList.map((ex) => {
                const pct = Number(ex.pct || 0);
                const passed = pct >= 50;
                return `
                  <div class="owner-row-item">
                    <div class="owner-row-main">
                      <strong>${escapeHtml(ex.exam_title || ex.exam_id)} · <span dir="ltr">${ex.total_score} / ${ex.max_score} (${pct}%)</span></strong>
                      <span class="owner-row-meta">
                        اختر: ${ex.mcq_score}/${ex.mcq_max} ·
                        مسائل: ${ex.problems_score}/${ex.problems_max} ·
                        كود: ${ex.code_score}/${ex.code_max} ·
                        ⏱ ${escapeHtml(formatDurationSecAr(ex.duration_seconds))}
                        ${ex.timed_out ? ' · انتهى الوقت' : ''}
                      </span>
                    </div>
                    <span class="owner-live-chip ${passed ? 'is-live' : 'chip-danger'}">${escapeHtml(formatAgoAr(ex.seconds_ago))}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      })()}

      <div class="owner-section-box">
        <h4>بيانات الجهاز والاتصال والتفضيلات</h4>
        <div class="owner-drawer-env-grid">
          <div class="owner-mini-stat"><span>نوع الجهاز</span><strong>${escapeHtml(dev)}</strong></div>
          <div class="owner-mini-stat"><span>نظام التشغيل</span><strong>${escapeHtml(os)}</strong></div>
          <div class="owner-mini-stat"><span>المتصفح</span><strong>${escapeHtml(br)}</strong></div>
          <div class="owner-mini-stat"><span>مصدر الدخول</span><strong>${escapeHtml(ref)}</strong></div>
          <div class="owner-mini-stat"><span>المظهر</span><strong>${escapeHtml(themeLbl)}</strong></div>
          <div class="owner-mini-stat"><span>وضع الأسئلة</span><strong>${escapeHtml(viewLbl)}</strong></div>
          <div class="owner-mini-stat"><span>أول زيارة</span><strong>${escapeHtml(formatDateTimeAr(d.first_seen))}</strong></div>
          <div class="owner-mini-stat"><span>آخر نشاط</span><strong>${escapeHtml(formatDateTimeAr(d.last_seen))}</strong></div>
        </div>
        <div class="owner-fb-intel-chip" style="margin-top:8px;"><span>آخر مكان وصل له:</span> <strong>${escapeHtml(lastLoc)}</strong></div>
      </div>

      <div class="owner-two-col owner-drawer-split">
        <div class="owner-section-box">
          <div class="owner-sec-head-row">
            <h4>آخر الجلسات (${sessions.length} من ${d.total_visits})</h4>
            <span class="owner-row-meta">اضغط على أي جلسة لفلترة حركاتها</span>
          </div>
          <div id="drawerSessionsList" class="owner-list owner-drawer-scroll">${sessHtml}</div>
        </div>
        <div class="owner-section-box">
          <div class="owner-sec-head-row">
            <h4>سجل نشاطه التفصيلي</h4>
            <span id="drawerTimelineCountNote" class="owner-row-meta">عرض ${timelineRes.shownCount} من أحدث ${events.length} حركة (الإجمالي الكلي: ${totalEventsAll})</span>
          </div>
          <div id="drawerSessFilterNotice" class="owner-sess-filter-bar ${activeDrawerSessionFilter === 'all' ? 'hidden' : ''}">
            <span>📌 يتم عرض حركات الجلسة المحددة فقط</span>
            <button type="button" class="btn-sm btn-outline" data-drawer-clear-session="1">عرض كل الجلسات ✕</button>
          </div>
          <div class="owner-timeline-toolbar">
            <div class="owner-mini-pills">
              <button type="button" class="chip-btn ${activeDrawerEventFilter === 'all' ? 'active' : ''}" data-drawer-ev-filter="all">الكل</button>
              <button type="button" class="chip-btn ${activeDrawerEventFilter === 'answers' ? 'active' : ''}" data-drawer-ev-filter="answers">الأسئلة</button>
              <button type="button" class="chip-btn ${activeDrawerEventFilter === 'wrong' ? 'active' : ''}" data-drawer-ev-filter="wrong">أخطاء ❌</button>
              <button type="button" class="chip-btn ${activeDrawerEventFilter === 'media' ? 'active' : ''}" data-drawer-ev-filter="media">PDF وصوت</button>
              <button type="button" class="chip-btn ${activeDrawerEventFilter === 'study' ? 'active' : ''}" data-drawer-ev-filter="study">شروحات</button>
              <button type="button" class="chip-btn ${activeDrawerEventFilter === 'nav' ? 'active' : ''}" data-drawer-ev-filter="nav">تنقل</button>
            </div>
            <input id="drawerTimelineSearch" class="owner-timeline-search" type="search" maxlength="60" placeholder="ابحث في حركاته (مادة، محاضرة، سؤال)..." value="${escapeHtml(activeDrawerSearch)}" />
          </div>
          <div id="drawerTimelineList" class="owner-list owner-drawer-scroll">${timelineRes.html}</div>
        </div>
      </div>

      <div class="owner-section-box">
        <h4>توزيع مذاكرته على المواد (${subjs.length})</h4>
        <div class="owner-list">${subjHtml}</div>
      </div>

      <div class="owner-section-box">
        <h4>محادثاته المشفّرة (${chats.length})</h4>
        <div class="owner-list">${chatHtml}</div>
      </div>
    `;

    // Restore scroll positions & search input focus cleanly
    modalEl.visitorDrawerBody.scrollTop = prevBodyScroll;
    const newSessEl = modalEl.visitorDrawerBody.querySelector('#drawerSessionsList');
    const newTimeEl = modalEl.visitorDrawerBody.querySelector('#drawerTimelineList');
    if (newSessEl) newSessEl.scrollTop = prevSessScroll;
    if (newTimeEl) newTimeEl.scrollTop = prevTimeScroll;
    if (searchWasFocused) {
      const inp = modalEl.visitorDrawerBody.querySelector('#drawerTimelineSearch');
      if (inp) {
        inp.focus();
        try {
          if (selStart != null && selEnd != null) inp.setSelectionRange(selStart, selEnd);
        } catch (_) {}
      }
    }
  }

  async function refreshOpenVisitorProfile(silent = false) {
    const vid = activeInspectVisitorId;
    if (!vid || !activeOwnerToken || visitorDrawerFetchBusy) return;
    visitorDrawerFetchBusy = true;
    if (!silent && modalEl.visitorDrawerRefreshBtn) {
      modalEl.visitorDrawerRefreshBtn.disabled = true;
      modalEl.visitorDrawerRefreshBtn.textContent = 'جاري التحديث...';
    }
    try {
      const res = await callRpc('get_visitor_detail_v1', { p_token: activeOwnerToken, p_visitor_id: vid }, false);
      if (activeInspectVisitorId !== vid) return;
      if (res && res.authorized === false) {
        closeVisitorDrawer();
        handleSessionExpired();
        return;
      }
      if (!res || !res.ok) {
        if (!silent && modalEl.visitorDrawerBody) {
          modalEl.visitorDrawerBody.innerHTML = '<div class="owner-empty">تعذر تحميل بيانات هذا المستخدم.</div>';
        }
        return;
      }
      renderVisitorDrawer(res, silent);
    } catch (_) {
      if (!silent && activeInspectVisitorId === vid && modalEl.visitorDrawerBody) {
        modalEl.visitorDrawerBody.innerHTML = '<div class="owner-empty">حدث خطأ أثناء الاتصال بالخادم. حاول مرة أخرى.</div>';
      }
    } finally {
      visitorDrawerFetchBusy = false;
      if (modalEl.visitorDrawerRefreshBtn) {
        modalEl.visitorDrawerRefreshBtn.disabled = false;
        modalEl.visitorDrawerRefreshBtn.textContent = '↻ تحديث الآن';
      }
    }
  }

  async function openVisitorProfile(vid) {
    if (!vid || !activeOwnerToken || !modalEl.visitorDrawerBackdrop || !modalEl.visitorDrawerBody) return;
    activeInspectVisitorId = vid;
    activeDrawerData = null;
    activeDrawerSessionFilter = 'all';
    activeDrawerEventFilter = 'all';
    activeDrawerSearch = '';
    drawerLastMaxEventId = 0;
    modalEl.visitorDrawerBackdrop.classList.remove('hidden');
    if (modalEl.visitorDrawerTitle) modalEl.visitorDrawerTitle.textContent = 'جاري تحميل ملف المستخدم...';
    if (modalEl.visitorDrawerLivePill) modalEl.visitorDrawerLivePill.textContent = 'جاري الاتصال...';
    modalEl.visitorDrawerBody.innerHTML = '<div class="owner-empty">جاري تحميل بيانات المستخدم وسجل نشاطه...</div>';
    await refreshOpenVisitorProfile(false);
    if (activeInspectVisitorId === vid) startVisitorDrawerPoll();
  }

  async function toggleBlockVisitor(vid, shouldBlock, triggerBtn) {
    if (!vid || !activeOwnerToken) return;
    const msg = shouldBlock
      ? 'هل تريد حظر هذا المستخدم من إرسال بلاغات أو رسائل جديدة؟ (يمكنك فك الحظر في أي وقت)'
      : 'هل تريد فك الحظر والسماح لهذا المستخدم بإرسال البلاغات مجدداً؟';
    if (!confirm(msg)) return;
    if (triggerBtn) triggerBtn.disabled = true;
    try {
      const res = await callRpc('toggle_block_visitor_v2', {
        p_token: activeOwnerToken,
        p_visitor_id: vid,
        p_block: Boolean(shouldBlock),
        p_reason: shouldBlock ? 'blocked_by_owner' : ''
      }, false);
      if (res && res.error === 'SESSION_EXPIRED') {
        handleSessionExpired();
        return;
      }
      await fetchAnalyticsWithToken(activeOwnerToken, true, false);
      if (activeInspectVisitorId === vid) {
        await openVisitorProfile(vid);
      }
    } catch (_) {
      if (triggerBtn) triggerBtn.disabled = false;
    }
  }

  // TAB 3: Subjects, Top Lectures, Section Split, PDFs & Hardest Topics
  function renderContentTab(data) {
    if (!modalEl.panelContent) return;
    const subjects = Array.isArray(data.by_subject) ? data.by_subject : [];
    const topLecs = Array.isArray(data.top_lectures) ? data.top_lectures : [];
    const sections = Array.isArray(data.by_section) ? data.by_section : [];
    const pdfs = Array.isArray(data.pdf_stats) ? data.pdf_stats : [];
    const topics = Array.isArray(data.top_topics) ? data.top_topics : [];

    const subjHtml = !subjects.length
      ? '<div class="owner-empty">لا توجد زيارات مسجلة بعد.</div>'
      : subjects
          .map((r) => `
            <div class="owner-row-item">
              <div class="owner-row-main">
                <strong>${escapeHtml(SUBJECT_LABELS[r.subject] || r.subject)}</strong>
                <span class="owner-row-meta">${r.visits} زيارة · ${r.unique_visitors} طالب فريد · ${formatMinutesAr(r.minutes)}</span>
              </div>
              <span class="owner-live-chip ${r.live_now > 0 ? 'is-live' : ''}">
                ${r.live_now > 0 ? `● ${r.live_now} الآن` : '0 الآن'}
              </span>
            </div>
          `)
          .join('');

    const pdfHtml = !pdfs.length
      ? '<div class="owner-empty">لم يتم فتح أو تحميل أي ملف PDF في هذه الفترة بعد.</div>'
      : pdfs
          .map((p) => `
            <div class="owner-row-item">
              <div class="owner-row-main">
                <strong>${escapeHtml(p.item_label)}</strong>
                <span class="owner-row-meta">${escapeHtml(SUBJECT_SHORT[p.subject] || p.subject)} · ${escapeHtml(p.item_key)}</span>
              </div>
              <div class="owner-chip-pair">
                <span class="owner-live-chip">👁 ${p.views} عرض</span>
                <span class="owner-live-chip is-live">⬇ ${p.downloads} تحميل</span>
              </div>
            </div>
          `)
          .join('');

    modalEl.panelContent.innerHTML = `
      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>توزيع الزيارات والوقت حسب المادة</h4>
          <div class="owner-list">${subjHtml}</div>
        </div>
        <div class="owner-section-box">
          <h4>مقارنة استخدام أقسام المنصة</h4>
          ${renderBarList(
            sections.map((s) => ({
              label: SECTION_LABELS[s.section] || s.section,
              sub: `${s.unique_visitors} طالب فريد`,
              value: s.views,
              displayVal: `${s.views} فتح`
            })),
            'لم تُسجل زيارات للأقسام في هذه الفترة بعد.'
          )}
        </div>
      </div>

      <div class="owner-section-box">
        <h4>ترتيب المحاضرات الأكثر فتحاً داخل كل مادة</h4>
        ${renderBarList(
          topLecs.map((l) => ({
            label: `${SUBJECT_SHORT[l.subject] || l.subject} · ${l.lecture_label}`,
            sub: `${l.unique_visitors} طالب فريد`,
            value: l.views,
            displayVal: `${l.views} مرة`
          })),
          'سيظهر ترتيب المحاضرات الأكثر فتحاً بمجرد دخول الطلاب للمحاضرات.'
        )}
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>عدّاد ملفات المحاضرات الأصلية PDF (عرض وتحميل)</h4>
          <div class="owner-list">${pdfHtml}</div>
        </div>
        <div class="owner-section-box">
          <h4>أكثر التوبكس طلباً للشرح التفصيلي بالعربي</h4>
          ${renderBarList(
            topics.map((t) => ({
              label: t.item_label,
              sub: `${SUBJECT_SHORT[t.subject] || t.subject}${t.lecture_label ? ` · ${t.lecture_label}` : ''} · ${t.unique_visitors} طالب`,
              value: t.opens,
              displayVal: `${t.opens} فتح`
            })),
            'لم يتم الضغط على أزرار الشرح التفصيلي للتوبكس بعد في هذه الفترة.'
          )}
        </div>
      </div>
    `;
  }

  // TAB 4: Question Bank Mastery, Accuracy, Hardest 10, Hints, Explains & Completions
  function renderQuizTab(data) {
    if (!modalEl.panelQuiz) return;
    const qo = data.quiz_overview || {};
    const qSubj = Array.isArray(data.quiz_by_subject) ? data.quiz_by_subject : [];
    const qLec = Array.isArray(data.quiz_by_lecture) ? data.quiz_by_lecture : [];
    const hardest = Array.isArray(data.hardest_questions) ? data.hardest_questions : [];
    const hints = Array.isArray(data.top_hint_questions) ? data.top_hint_questions : [];

    const accTone = (pct) => (pct >= 75 ? 'good' : pct >= 50 ? 'warn' : 'bad');

    const hardestHtml = !hardest.length
      ? '<div class="owner-empty">لا توجد إجابات خاطئة مسجلة بعد في هذه الفترة.</div>'
      : hardest
          .map((q, idx) => `
            <div class="owner-row-item">
              <div class="owner-row-main">
                <strong>#${idx + 1} · ${escapeHtml(q.item_label)}</strong>
                <span class="owner-row-meta">${escapeHtml(SUBJECT_SHORT[q.subject] || q.subject)} · ${escapeHtml(q.lecture_label || `محاضرة ${q.lecture_num}`)} · أخطأ ${q.wrong_count} من ${q.attempts} محاولة</span>
              </div>
              <span class="owner-live-chip chip-danger">${Number(q.wrong_pct || 0).toFixed(0)}% خطأ</span>
            </div>
          `)
          .join('');

    const hintsHtml = !hints.length
      ? '<div class="owner-empty">لم يتم فتح أي تلميح في هذه الفترة بعد.</div>'
      : hints
          .map((q, idx) => `
            <div class="owner-row-item">
              <div class="owner-row-main">
                <strong>#${idx + 1} · ${escapeHtml(q.item_label)}</strong>
                <span class="owner-row-meta">${escapeHtml(SUBJECT_SHORT[q.subject] || q.subject)} · ${escapeHtml(q.lecture_label || `محاضرة ${q.lecture_num}`)}</span>
              </div>
              <span class="owner-live-chip">💡 ${q.hint_opens} مرة</span>
            </div>
          `)
          .join('');

    modalEl.panelQuiz.innerHTML = `
      <div class="owner-kpi-grid owner-kpi-grid-4">
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">إجمالي الأسئلة المحلولة</span>
          <strong class="owner-kpi-val">${qo.total_answers ?? 0}</strong>
          <span class="owner-kpi-sub">صح: ${qo.total_correct ?? 0} · غلط: ${qo.total_wrong ?? 0}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">متوسط الدقة العام</span>
          <strong class="owner-kpi-val">${Number(qo.accuracy_pct || 0).toFixed(1)}%</strong>
          <span class="owner-kpi-sub">نسبة الإجابات الصحيحة</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">إتمام محاضرات كاملة</span>
          <strong class="owner-kpi-val">${qo.total_completions ?? 0}</strong>
          <span class="owner-kpi-sub">من أول سؤال لآخر سؤال</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">مرات فتح التلميح والشرح</span>
          <strong class="owner-kpi-val">${qo.total_hints ?? 0} / ${qo.total_explains ?? 0}</strong>
          <span class="owner-kpi-sub">تلميح / شرح مفصل</span>
        </div>
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>نسبة فتح زر الشرح والتوضيح بعد الإجابة</h4>
          ${renderBarList(
            [
              {
                label: 'فتح الشرح بعد الإجابة الخطأ',
                sub: 'مؤشر اهتمام الطلاب بفهم غلطهم',
                value: Number(qo.explain_after_wrong_pct || 0),
                displayVal: `${Number(qo.explain_after_wrong_pct || 0).toFixed(1)}%`,
                tone: 'bad'
              },
              {
                label: 'فتح الشرح بعد الإجابة الصحيحة',
                sub: 'لتثبيت الفهم والتأكد من السبب',
                value: Number(qo.explain_after_right_pct || 0),
                displayVal: `${Number(qo.explain_after_right_pct || 0).toFixed(1)}%`,
                tone: 'good'
              }
            ],
            'لا توجد بيانات بعد.',
            100
          )}
        </div>

        <div class="owner-section-box">
          <h4>متوسط نسبة الصح لكل مادة</h4>
          ${renderBarList(
            qSubj.map((s) => ({
              label: SUBJECT_LABELS[s.subject] || s.subject,
              sub: `${s.correct} صح من ${s.answers} سؤال`,
              value: Number(s.accuracy_pct || 0),
              displayVal: `${Number(s.accuracy_pct || 0).toFixed(1)}%`,
              tone: accTone(Number(s.accuracy_pct || 0))
            })),
            'لا توجد إجابات أسئلة في هذه الفترة بعد.',
            100
          )}
        </div>
      </div>

      <div class="owner-section-box">
        <h4>متوسط الدقة ومرات الإتمام لكل محاضرة</h4>
        ${renderBarList(
          qLec.map((l) => ({
            label: `${SUBJECT_SHORT[l.subject] || l.subject} · ${l.lecture_label}`,
            sub: `${l.correct} صح من ${l.answers} إجابة · إتمام كامل: ${l.completions} مرة`,
            value: Number(l.accuracy_pct || 0),
            displayVal: `${Number(l.accuracy_pct || 0).toFixed(1)}%`,
            tone: accTone(Number(l.accuracy_pct || 0))
          })),
          'سيظهر أداء المحاضرات بمجرد بدء الطلاب في حل الأسئلة.',
          100
        )}
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>أصعب 10 أسئلة على مستوى الدفعة (الأكثر خطأً)</h4>
          <div class="owner-list">${hardestHtml}</div>
        </div>
        <div class="owner-section-box">
          <h4>أكثر 10 أسئلة الطلبة بتفتح فيها التلميح</h4>
          <div class="owner-list">${hintsHtml}</div>
        </div>
      </div>
    `;
  }

  // TAB 5: Devices, OS, Browsers (incl. WhatsApp), Referrers, Theme & View Mode
  function renderDevicesTab(data) {
    if (!modalEl.panelDevices) return;
    const d = data.devices || {};
    const byDevice = Array.isArray(d.by_device) ? d.by_device : [];
    const byOs = Array.isArray(d.by_os) ? d.by_os : [];
    const byBrowser = Array.isArray(d.by_browser) ? d.by_browser : [];
    const byRef = Array.isArray(d.by_referrer) ? d.by_referrer : [];
    const byTheme = Array.isArray(d.by_theme) ? d.by_theme : [];
    const byView = Array.isArray(d.by_view_mode) ? d.by_view_mode : [];

    const countKey = (arr, key) => {
      const f = arr.find((x) => x.key === key);
      return f ? Number(f.count || 0) : 0;
    };

    modalEl.panelDevices.innerHTML = `
      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>تفضيل المظهر (النهاري مقابل الليلي)</h4>
          ${renderSplitBar('الوضع النهاري (كشكول أبيض)', countKey(byTheme, 'light'), 'الوضع الليلي', countKey(byTheme, 'dark'))}
        </div>
        <div class="owner-section-box">
          <h4>تفضيل وضع عرض الأسئلة</h4>
          ${renderSplitBar('سؤال بسؤال', countKey(byView, 'single'), 'كل الأسئلة معاً', countKey(byView, 'all'))}
        </div>
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>توزيع أنظمة التشغيل (أندرويد / آيفون / كمبيوتر)</h4>
          ${renderBarList(
            byOs.map((x) => ({ label: OS_LABELS[x.key] || x.key, value: x.count })),
            'لا توجد بيانات بعد.'
          )}
        </div>
        <div class="owner-section-box">
          <h4>توزيع الأجهزة</h4>
          ${renderBarList(
            byDevice.map((x) => ({ label: DEVICE_LABELS[x.key] || x.key, value: x.count })),
            'لا توجد بيانات بعد.'
          )}
        </div>
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>المتصفحات (شامل متصفح واتساب الداخلي)</h4>
          ${renderBarList(
            byBrowser.map((x) => ({
              label: BROWSER_LABELS[x.key] || x.key,
              value: x.count,
              tone: x.key === 'whatsapp' ? 'good' : ''
            })),
            'لا توجد بيانات بعد.'
          )}
        </div>
        <div class="owner-section-box">
          <h4>مصادر الدخول للموقع</h4>
          ${renderBarList(
            byRef.map((x) => ({ label: REFERRER_LABELS[x.key] || x.key, value: x.count })),
            'لا توجد بيانات بعد.'
          )}
        </div>
      </div>
    `;
  }

  // TAB 6: Student Feedback Inbox & Database Storage Usage
  function renderInboxAndDbTab(data, preserveOpenReplyForm = false) {
    const fb = data.feedback || { unread_count: 0, total_count: 0, items: [] };
    const items = Array.isArray(fb.items) ? fb.items : [];
    const filtered = activeFbFilter === 'all' ? items : items.filter((x) => x.status === activeFbFilter);

    const hasActiveReplyDraft = Boolean(
      preserveOpenReplyForm &&
      modalEl.feedbackList &&
      modalEl.feedbackList.querySelector('.owner-fb-reply-form:not(.hidden)')
    );

    if (modalEl.feedbackList && !hasActiveReplyDraft) {
      if (!filtered.length) {
        modalEl.feedbackList.innerHTML = `<div class="owner-empty">${
          items.length ? 'لا توجد رسائل بهذه الحالة.' : 'لا توجد ملاحظات أو بلاغات من الطلاب حتى الآن.'
        }</div>`;
      } else {
        modalEl.feedbackList.innerHTML = filtered
          .map((item) => {
            const cat = CATEGORY_LABELS[item.category] || item.category;
            const st = STATUS_LABELS[item.status] || item.status;
            const sender = item.sender_name ? item.sender_name : 'طالب مجهول';
            const subj = SUBJECT_SHORT[item.subject] || item.subject || '';
            const ctxStr = [subj, item.lecture_label, SECTION_LABELS[item.section] || ''].filter(Boolean).join(' · ');
            const hasReply = Boolean(item.owner_reply && String(item.owner_reply).trim());
            const replySeenTag = item.reply_seen_at
              ? '<span class="owner-reply-seen is-seen">✓ الطالب قرأ الرد</span>'
              : '<span class="owner-reply-seen">• لم يقرأه بعد</span>';
            const tag = item.visitor_tag || '—';
            const osLbl = OS_LABELS[item.os_family] || item.os_family || '—';
            const brLbl = BROWSER_LABELS[item.browser_family] || item.browser_family || '—';
            const devLbl = DEVICE_LABELS[item.device_type] || item.device_type || '—';
            const refLbl = REFERRER_LABELS[item.referrer_source] || item.referrer_source || '—';
            const themeLbl = item.theme_pref === 'dark' ? 'ليلي' : 'نهاري';
            const techPieces = [devLbl, osLbl, brLbl];
            if (item.viewport) techPieces.push(`شاشة ${escapeHtml(item.viewport)}`);
            techPieces.push(`مظهر ${themeLbl}`);
            if (item.app_version) techPieces.push(`v${item.app_version}`);
            const activityPieces = [
              `${item.visitor_total_visits || 0} زيارة (${item.visitor_active_days || 0} ي)`,
              `مذاكرة ${formatMinutesAr(item.visitor_total_minutes || 0)}`
            ];
            if (Number(item.visitor_solved_questions || 0) > 0) {
              activityPieces.push(`حل ${item.visitor_solved_questions} سؤال (${Number(item.visitor_accuracy_pct || 0).toFixed(0)}%)`);
            }
            if (Number(item.visitor_pdf_views || 0) > 0) {
              activityPieces.push(`PDF: ${item.visitor_pdf_views}`);
            }
            if (Number(item.visitor_feedback_count || 0) > 1) {
              activityPieces.push(`إجمالي رسائله: ${item.visitor_feedback_count}`);
            }
            const studiedStr = Array.isArray(item.visitor_subjects) && item.visitor_subjects.length
              ? item.visitor_subjects.map((s) => SUBJECT_SHORT[s] || s).join('، ')
              : '';
            return `
              <div class="owner-fb-card status-${escapeHtml(item.status)} ${item.is_blocked ? 'is-blocked' : ''}" data-fb-card-id="${item.id}">
                <div class="owner-fb-top">
                  <div class="owner-fb-meta-left">
                    <span class="owner-fb-cat cat-${escapeHtml(item.category)}">${escapeHtml(cat)}</span>
                    ${item.visitor_id ? `<button class="owner-visitor-tag-btn is-compact" type="button" data-inspect-visitor="${escapeHtml(item.visitor_id)}" title="افتح ملف هذا المستخدم بالكامل">👤 #${escapeHtml(tag)}</button>` : ''}
                    <strong>${escapeHtml(sender)}</strong>
                    <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(item.created_at))}</span>
                    ${item.visitor_online_now ? '<span class="owner-live-chip is-live">● متصل الآن</span>' : (item.visitor_seconds_ago != null ? `<span class="owner-mini-tag">آخر ظهور ${escapeHtml(formatAgoAr(item.visitor_seconds_ago))}</span>` : '')}
                    ${item.is_blocked ? '<span class="owner-live-chip chip-danger">🚫 محظور</span>' : ''}
                  </div>
                  <span class="owner-live-chip ${item.status === 'new' ? 'chip-danger' : item.status === 'resolved' ? 'is-live' : ''}">${escapeHtml(st)}</span>
                </div>
                <p class="owner-fb-msg">${escapeHtml(item.message)}</p>
                <div class="owner-fb-intel-grid">
                  <div class="owner-fb-intel-chip"><span>الجهاز والبيئة:</span> <strong>${escapeHtml(techPieces.join(' · '))}</strong></div>
                  <div class="owner-fb-intel-chip"><span>المكان والمصدر:</span> <strong>${escapeHtml(ctxStr || 'الرئيسية')} · ${escapeHtml(refLbl)}${item.page_route ? ` · ${escapeHtml(item.page_route)}` : ''}</strong></div>
                  <div class="owner-fb-intel-chip"><span>نشاطه على المنصة:</span> <strong>${escapeHtml(activityPieces.join(' · '))}${studiedStr ? ` · المواد: ${escapeHtml(studiedStr)}` : ''}${item.visitor_first_seen ? ` · أول زيارة: ${escapeHtml(formatDateTimeAr(item.visitor_first_seen))}` : ''}</strong></div>
                </div>
                ${
                  hasReply
                    ? `
                      <div class="owner-fb-reply-box">
                        <div class="owner-fb-reply-head">
                          <strong>↩ ردك على الطالب</strong>
                          <div class="owner-fb-reply-meta">
                            <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(item.replied_at))}</span>
                            ${replySeenTag}
                          </div>
                        </div>
                        <p class="owner-fb-reply-text">${escapeHtml(item.owner_reply)}</p>
                      </div>
                    `
                    : ''
                }
                <div class="owner-fb-foot">
                  <div class="owner-fb-actions">
                    ${item.visitor_id ? `<button class="btn-sm btn-outline" data-inspect-visitor="${escapeHtml(item.visitor_id)}" type="button">👤 ملف المستخدم</button>` : ''}
                    ${item.status === 'new' ? `<button class="btn-sm btn-outline" data-fb-act="mark_read" data-fb-id="${item.id}" type="button">✓ مقروء</button>` : ''}
                    ${item.status !== 'resolved' ? `<button class="btn-sm btn-outline" data-fb-act="mark_resolved" data-fb-id="${item.id}" type="button">✅ تم الحل</button>` : `<button class="btn-sm btn-outline" data-fb-act="reopen" data-fb-id="${item.id}" type="button">↺ إعادة فتح</button>`}
                    ${item.visitor_id ? `<button class="btn-sm btn-outline ${item.is_blocked ? '' : 'owner-fb-del'}" data-toggle-block-visitor="${escapeHtml(item.visitor_id)}" data-block-state="${item.is_blocked ? '0' : '1'}" type="button">${item.is_blocked ? '✓ فك الحظر' : '🚫 حظر'}</button>` : ''}
                    <button class="btn-sm btn-outline owner-fb-del" data-fb-act="delete" data-fb-id="${item.id}" type="button">🗑 حذف</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }

    if (modalEl.dbUsageBox) {
      const db = data.db_usage || {};
      const usedMb = Number(db.db_mb || 0);
      const limitMb = Number(db.free_limit_mb || 500);
      const pct = Math.min(100, (usedMb / Math.max(1, limitMb)) * 100);
      modalEl.dbUsageBox.innerHTML = `
        <div class="owner-sec-head-row">
          <h4>استهلاك مساحة قاعدة البيانات (خطة Supabase المجانية)</h4>
          <span class="owner-row-meta" dir="ltr">${usedMb.toFixed(2)} MB / ${limitMb} MB (${pct.toFixed(1)}%)</span>
        </div>
        <div class="owner-bar-track owner-db-track"><div class="owner-bar-fill" style="width:${Math.max(2, pct)}%"></div></div>
        <div class="owner-stat-strip">
          <div class="owner-mini-stat"><span>حجم جداول التحليلات</span><strong dir="ltr">${Number(db.analytics_kb || 0).toFixed(1)} KB</strong></div>
          <div class="owner-mini-stat"><span>صفوف الجلسات</span><strong>${db.sessions_rows ?? 0}</strong></div>
          <div class="owner-mini-stat"><span>صفوف الأحداث</span><strong>${db.events_rows ?? 0}</strong></div>
          <div class="owner-mini-stat"><span>صفوف الملاحظات</span><strong>${db.feedback_rows ?? 0}</strong></div>
        </div>
      `;
    }
  }

  function renderDashboardData(data, fromAutoRefresh = false) {
    latestData = data;
    const liveNum = data.live_online_now ?? 0;
    const legacyUnread = (data.feedback && data.feedback.unread_count) || 0;
    const chatUnread = activeChatThreads.reduce((a, t) => a + Number(t.unread_for_admin || 0), 0);
    const unreadNum = chatUnread + legacyUnread;
    const visitorsNum = Number(data.unique_visitors ?? (Array.isArray(data.visitors_profiles) ? data.visitors_profiles.length : 0));

    if (modalEl.headLiveNum) modalEl.headLiveNum.textContent = String(liveNum);
    if (modalEl.tabLivePill) {
      modalEl.tabLivePill.textContent = String(liveNum);
      modalEl.tabLivePill.classList.toggle('is-alert', liveNum > 0);
    }
    if (modalEl.tabVisitorsPill) {
      modalEl.tabVisitorsPill.textContent = String(visitorsNum);
    }
    if (modalEl.tabUnreadPill) {
      modalEl.tabUnreadPill.textContent = String(unreadNum);
      modalEl.tabUnreadPill.classList.toggle('is-danger', unreadNum > 0);
    }

    renderOverviewTab(data);
    renderLiveTab(data);
    renderVisitorsTab(data);
    renderContentTab(data);
    renderQuizTab(data);
    renderDevicesTab(data);
    renderInboxAndDbTab(data, fromAutoRefresh);

    const nowStr = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (modalEl.lastUpdatedText) {
      modalEl.lastUpdatedText.textContent = `آخر تحديث: ${nowStr} (تلقائي كل 15 ث)`;
    }
  }

  // Export Report Utilities (CSV Excel-Ready with UTF-8 BOM + Formula Injection Protection)
  function csvCell(v) {
    let raw = String(v ?? '');
    if (/^[\s]*[=+\-@\t\r]/.test(raw)) {
      raw = `'${raw}`;
    }
    const s = raw.replace(/"/g, '""');
    return `"${s}"`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function exportCsvReport() {
    if (!latestData) return;
    const d = latestData;
    const rows = [];
    const add = (...cols) => rows.push(cols.map(csvCell).join(','));

    add('تقرير تحليلات المنصة', `الفترة: ${d.range}`, `تاريخ التصدير: ${new Date().toLocaleString('ar-EG')}`);
    rows.push('');

    add('=== 1. النظرة العامة ===');
    add('المؤشر', 'القيمة');
    add('متصلون الآن', d.live_online_now);
    add('ذروة متصلين اليوم', d.peak_concurrent_today);
    add('أعلى ذروة متصلين (الكل)', d.peak_concurrent_all);
    add('إجمالي الزيارات', d.total_visits);
    add('الزوار الفريدين', d.unique_visitors);
    add('إجمالي الدقائق', d.total_minutes);
    add('متوسط الجلسة (دقيقة)', d.avg_minutes);
    add('أطول جلسة (دقيقة)', d.longest_session_minutes);
    add('زوار جدد', d.new_visitors);
    add('زوار عائدون', d.returning_visitors);
    add('نسبة الرجوع تاني يوم %', d.next_day_retention_pct);
    rows.push('');

    add('=== 2. الزيارات اليومية ===');
    add('التاريخ', 'الزيارات', 'الفريدين', 'الدقائق');
    (d.daily_series || []).forEach((x) => add(x.date, x.visits, x.unique_visitors, x.minutes));
    rows.push('');

    add('=== 3. ساعات الذروة (24 ساعة - القاهرة) ===');
    add('الساعة', 'الزيارات', 'الدقائق');
    (d.hourly_heatmap || []).forEach((x) => add(`${String(x.hour).padStart(2, '0')}:00`, x.visits, x.minutes));
    rows.push('');

    add('=== 4. المواد ===');
    add('المادة', 'الزيارات', 'الفريدين', 'الدقائق', 'متصلون الآن');
    (d.by_subject || []).forEach((x) => add(SUBJECT_LABELS[x.subject] || x.subject, x.visits, x.unique_visitors, x.minutes, x.live_now));
    rows.push('');

    add('=== 5. أكثر المحاضرات فتحاً ===');
    add('المادة', 'المحاضرة', 'مرات الفتح', 'الطلاب الفريدين');
    (d.top_lectures || []).forEach((x) => add(SUBJECT_SHORT[x.subject] || x.subject, x.lecture_label, x.views, x.unique_visitors));
    rows.push('');

    add('=== 6. ملفات PDF ===');
    add('المادة', 'الملف', 'العرض', 'التحميل');
    (d.pdf_stats || []).forEach((x) => add(SUBJECT_SHORT[x.subject] || x.subject, x.item_label, x.views, x.downloads));
    rows.push('');

    add('=== 7. بنك الأسئلة ===');
    const qo = d.quiz_overview || {};
    add('إجمالي الإجابات', qo.total_answers, 'الدقة %', qo.accuracy_pct, 'إتمام محاضرات', qo.total_completions);
    add('فتح الشرح بعد خطأ %', qo.explain_after_wrong_pct, 'فتح الشرح بعد صح %', qo.explain_after_right_pct);
    rows.push('');

    add('=== 8. أصعب 10 أسئلة ===');
    add('المادة', 'المحاضرة', 'السؤال', 'الأخطاء', 'المحاولات', 'نسبة الخطأ %');
    (d.hardest_questions || []).forEach((x) => add(SUBJECT_SHORT[x.subject] || x.subject, x.lecture_label, x.item_label, x.wrong_count, x.attempts, x.wrong_pct));
    rows.push('');

    add('=== 9. ملاحظات الطلاب ===');
    add('التاريخ', 'المستخدم', 'النوع', 'الاسم', 'الحالة', 'الجهاز والنظام', 'الشاشة والإصدار', 'المكان', 'الرسالة', 'رد صاحب المنصة');
    ((d.feedback && d.feedback.items) || []).forEach((x) =>
      add(
        x.created_at,
        `#${x.visitor_tag || ''}`,
        CATEGORY_LABELS[x.category] || x.category,
        x.sender_name || 'مجهول',
        STATUS_LABELS[x.status] || x.status,
        `${DEVICE_LABELS[x.device_type] || x.device_type} / ${OS_LABELS[x.os_family] || x.os_family} / ${BROWSER_LABELS[x.browser_family] || x.browser_family}`,
        `${x.viewport || ''} ${x.app_version ? `v${x.app_version}` : ''}`.trim(),
        `${x.subject} ${x.lecture_label}`,
        x.message,
        x.owner_reply || ''
      )
    );
    rows.push('');

    add('=== 10. ملفات المستخدمين (أحدث 60) ===');
    add('رمز المستخدم', 'الاسم', 'الزيارات', 'الأيام', 'إجمالي الدقائق', 'الأسئلة المحلولة', 'الدقة %', 'PDF عرض', 'الجهاز', 'النظام', 'المتصفح', 'المصدر', 'أول زيارة', 'آخر نشاط');
    (d.visitors_profiles || []).forEach((v) =>
      add(
        `#${v.visitor_tag || ''}`,
        v.known_name || '',
        v.total_visits,
        v.active_days,
        v.total_minutes,
        v.solved_questions,
        v.accuracy_pct,
        v.pdf_views,
        DEVICE_LABELS[v.device_type] || v.device_type,
        OS_LABELS[v.os_family] || v.os_family,
        BROWSER_LABELS[v.browser_family] || v.browser_family,
        REFERRER_LABELS[v.referrer_source] || v.referrer_source,
        v.first_seen,
        v.last_seen
      )
    );

    if (latestRatingsData && Array.isArray(latestRatingsData.items) && latestRatingsData.items.length) {
      rows.push('');
      add('=== 11. تقييمات المنصة (من 5 نجوم) ===');
      add('التاريخ', 'المستخدم', 'التقييم (من 5)', 'التعليق', 'الجهاز', 'النظام', 'المتصفح', 'المصدر', 'الشاشة', 'المنطقة الزمنية', 'الزيارات', 'إجمالي الدقائق', 'الأسئلة المحلولة', 'الدقة %', 'المادة عند التقييم', 'الإصدار');
      latestRatingsData.items.forEach((r) =>
        add(
          r.created_at,
          `#${r.visitor_tag || ''}`,
          r.rating,
          r.comment || '',
          DEVICE_LABELS[r.device_type] || r.device_type,
          OS_LABELS[r.os_family] || r.os_family,
          BROWSER_LABELS[r.browser_family] || r.browser_family,
          REFERRER_LABELS[r.referrer_source] || r.referrer_source,
          r.viewport || r.screen_res || '',
          r.timezone || '',
          r.total_visits,
          r.total_minutes,
          r.solved_questions,
          r.accuracy_pct,
          SUBJECT_LABELS[r.subject] || r.subject,
          r.app_version || ''
        )
      );
    }

    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`mnu-analytics-${d.range}-${stamp}.csv`, '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8;');
  }

  function exportJsonReport() {
    if (!latestData) return;
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`mnu-analytics-${latestData.range}-${stamp}.json`, JSON.stringify(latestData, null, 2), 'application/json;charset=utf-8;');
  }

  // Dynamically mount the 6-tab Command Center ONLY after server token verification succeeds
  function mountDashboardShell() {
    if (!modalEl.dashView) return;
    if (modalEl.tabNav && modalEl.dashView.contains(modalEl.tabNav)) return;

    modalEl.dashView.innerHTML = `
      <div class="owner-dash-toolbar">
        <div class="owner-range-wrap">
          <div id="ownerRangeGroup" class="owner-range-group" role="group" aria-label="الفترة الزمنية">
            <button class="chip-btn ${activeRange === 'today' ? 'active' : ''}" data-owner-range="today" type="button">اليوم</button>
            <button class="chip-btn ${activeRange === '7d' ? 'active' : ''}" data-owner-range="7d" type="button">آخر 7 أيام</button>
            <button class="chip-btn ${activeRange === '30d' ? 'active' : ''}" data-owner-range="30d" type="button">آخر 30 يوماً</button>
            <button class="chip-btn ${activeRange === 'all' ? 'active' : ''}" data-owner-range="all" type="button">كل الوقت</button>
          </div>
          <span id="ownerLastUpdated" class="owner-updated-text">جاري التحميل...</span>
        </div>

        <div class="owner-dash-actions">
          <button id="ownerRefreshBtn" class="btn-sm btn-outline" type="button">↻ تحديث</button>
          <button id="ownerExportCsvBtn" class="btn-sm btn-outline" type="button">⬇ تقرير CSV</button>
          <button id="ownerExportJsonBtn" class="btn-sm btn-outline" type="button">⬇ JSON</button>
          <button id="ownerLockOutBtn" class="btn-sm btn-outline" type="button">🔒 قفل</button>
        </div>
      </div>

      <nav id="ownerTabNav" class="owner-tab-nav" role="tablist" aria-label="أقسام لوحة التحكم">
        <button class="owner-tab-btn active" data-owner-tab="overview" role="tab" aria-selected="true" type="button">
          <span>الوقت والذروة</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="live" role="tab" aria-selected="false" type="button">
          <span>البث المباشر</span>
          <span id="ownerTabLivePill" class="owner-tab-pill">0</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="visitors" role="tab" aria-selected="false" type="button">
          <span>المستخدمون والملفات</span>
          <span id="ownerTabVisitorsPill" class="owner-tab-pill">0</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="exams" role="tab" aria-selected="false" type="button">
          <span>📝 الامتحانات</span>
          <span id="ownerTabExamsPill" class="owner-tab-pill">0</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="ratings" role="tab" aria-selected="false" type="button">
          <span>⭐ التقييمات</span>
          <span id="ownerTabRatingsPill" class="owner-tab-pill">0</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="content" role="tab" aria-selected="false" type="button">
          <span>المواد والملفات</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="quiz" role="tab" aria-selected="false" type="button">
          <span>الأسئلة والمستوى</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="devices" role="tab" aria-selected="false" type="button">
          <span>الأجهزة والتفضيلات</span>
        </button>
        <button class="owner-tab-btn" data-owner-tab="inbox" role="tab" aria-selected="false" type="button">
          <span>الشات المشفّر والإشعارات</span>
          <span id="ownerTabUnreadPill" class="owner-tab-pill">0</span>
        </button>
        <button id="ownerTabSecurityBtn" class="owner-tab-btn ${activeAdminProfile && activeAdminProfile.role === 'owner' ? '' : 'hidden'}" data-owner-tab="security" role="tab" aria-selected="false" type="button">
          <span>المشرفون والأمان</span>
        </button>
      </nav>

      <div class="owner-tab-panels">
        <div id="ownerPanelOverview" class="owner-tab-panel" data-panel="overview"></div>
        <div id="ownerPanelLive" class="owner-tab-panel hidden" data-panel="live"></div>
        <div id="ownerPanelVisitors" class="owner-tab-panel hidden" data-panel="visitors">
          <div class="owner-section-box">
            <div class="owner-sec-head-row">
              <h4>دليل المستخدمين والملفات التفصيلية</h4>
              <div id="ownerVisitorsFilterGroup" class="owner-mini-pills">
                <button class="chip-btn active" data-vfilter="all" type="button">الكل</button>
                <button class="chip-btn" data-vfilter="online" type="button">متصل الآن</button>
                <button class="chip-btn" data-vfilter="quran" type="button">📖 مشغّل القرآن</button>
                <button class="chip-btn" data-vfilter="returning" type="button">عائدون</button>
                <button class="chip-btn" data-vfilter="feedback" type="button">لديهم شات مشفّر</button>
                <button class="chip-btn" data-vfilter="blocked" type="button">محظورون</button>
              </div>
            </div>
            <div class="owner-visitors-toolbar">
              <input id="ownerVisitorsSearchInput" class="owner-visitors-search" type="search" maxlength="60" placeholder="ابحث برمز المستخدم #... أو الشيخ أو السورة أو المادة..." />
              <div id="ownerVisitorsSortGroup" class="owner-mini-pills">
                <button class="chip-btn active" data-vsort="last_seen" type="button">الأحدث نشاطاً</button>
                <button class="chip-btn" data-vsort="minutes" type="button">الأكثر وقتاً</button>
                <button class="chip-btn" data-vsort="quran" type="button">📖 الأكثر استماعاً</button>
                <button class="chip-btn" data-vsort="solved" type="button">الأكثر أسئلة</button>
                <button class="chip-btn" data-vsort="visits" type="button">الأكثر زيارات</button>
              </div>
            </div>
            <p id="ownerVisitorsCountNote" class="owner-row-meta" style="margin:0 0 10px;"></p>
            <div id="ownerVisitorsList" class="owner-list"></div>
          </div>
        </div>
        <div id="ownerPanelExams" class="owner-tab-panel hidden" data-panel="exams"></div>
        <div id="ownerPanelRatings" class="owner-tab-panel hidden" data-panel="ratings"></div>
        <div id="ownerPanelContent" class="owner-tab-panel hidden" data-panel="content"></div>
        <div id="ownerPanelQuiz" class="owner-tab-panel hidden" data-panel="quiz"></div>
        <div id="ownerPanelDevices" class="owner-tab-panel hidden" data-panel="devices"></div>
        <div id="ownerPanelInbox" class="owner-tab-panel hidden" data-panel="inbox">
          <!-- End-to-End Encrypted Two-Way Chat Workspace -->
          <div class="owner-section-box e2ee-admin-chat-section">
            <div class="owner-sec-head-row">
              <h4>🔒 الشات المشفّر ثنائي الاتجاه (نص + صور · E2EE)</h4>
              <div class="owner-mini-pills">
                <div id="adminChatFilterGroup" class="owner-mini-pills">
                  <button class="chip-btn active" data-cfilter="all" type="button">الكل</button>
                  <button class="chip-btn" data-cfilter="open" type="button">نشطة</button>
                  <button class="chip-btn" data-cfilter="unread" type="button">غير مقروءة</button>
                  <button class="chip-btn" data-cfilter="resolved" type="button">تم الحل</button>
                </div>
                <button id="adminChatRefreshBtn" class="btn-sm btn-outline" type="button">↻ تحديث</button>
              </div>
            </div>

            <div id="adminChatVaultBox" class="e2ee-vault-box hidden"></div>

            <div id="adminChatWorkspace" class="admin-chat-workspace hidden">
              <div id="adminChatThreadsList" class="admin-chat-threads"></div>
              <div id="adminChatActiveBox" class="admin-chat-active">
                <div id="adminChatActiveHead" class="admin-chat-active-head">
                  <span class="owner-row-meta">اختر محادثة من القائمة لفتح الشات وفك تشفير الرسائل والصور</span>
                </div>
                <div id="adminChatActiveStream" class="chat-messages-stream admin-chat-stream"></div>
                <form id="adminChatReplyForm" class="chat-reply-composer hidden">
                  <div id="adminChatReplyImgWrap" class="chat-img-preview hidden">
                    <img id="adminChatReplyImgPreview" alt="معاينة الصورة" />
                    <button id="adminChatReplyImgClear" class="btn-sm btn-outline" type="button">✕ إزالة</button>
                  </div>
                  <div class="chat-composer-row">
                    <label class="icon-btn chat-img-icon-btn" for="adminChatReplyImgInput" title="إرفاق صورة مشفّرة" aria-label="إرفاق صورة مشفّرة">📎</label>
                    <input id="adminChatReplyImgInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/bmp" class="hidden" />
                    <textarea id="adminChatReplyInput" rows="2" maxlength="1500" placeholder="اكتب ردك المشفّر للطالب هنا..."></textarea>
                    <button id="adminChatReplySendBtn" class="btn-sm btn-primary" type="submit">إرسال ←</button>
                  </div>
                  <div class="owner-fb-reply-form-foot">
                    <label class="owner-check-row">
                      <input id="adminChatReplyResolveChk" type="checkbox" />
                      <span>تحديد المحادثة كـ «تم الحل» بعد الرد</span>
                    </label>
                    <div id="adminChatReplyStatus" class="hidden"></div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div class="owner-section-box owner-ann-section">
            <div class="owner-sec-head-row">
              <h4>📢 إرسال إشعار فوري للدفعة كلها (يظهر أول ما يفتحوا الموقع)</h4>
            </div>
            <form id="ownerAnnForm" class="owner-ann-form" autocomplete="off">
              <div class="owner-ann-grid">
                <input id="ownerAnnTitle" type="text" maxlength="120" required placeholder="عنوان الإشعار (مثال: تحديث جديد في Deep Learning 🔥)" />
                <select id="ownerAnnStyle" aria-label="طريقة عرض الإشعار">
                  <option value="modal" selected>نافذة بارزة عند فتح الموقع (موصى به)</option>
                  <option value="banner">شريط إعلان علوي تحت الهيدر</option>
                </select>
              </div>
              <textarea id="ownerAnnMessage" rows="3" maxlength="1500" required placeholder="اكتب رسالتك أو التحديثات الجديدة للدفعة... هتظهر تلقائياً مرة واحدة لكل طالب يفتح الموقع."></textarea>
              <div class="owner-ann-foot">
                <select id="ownerAnnTarget" aria-label="زر انتقال مباشر اختياري">
                  <option value="">بدون زر انتقال مباشر</option>
                  ${(Array.isArray(window.SUBJECT_REGISTRY) ? window.SUBJECT_REGISTRY : []).map((s) => {
                    const name = escapeHtml(s.shortCode || s.titleEn || s.id);
                    const full = escapeHtml(s.titleEn || s.titleAr || s.id);
                    const sid = escapeHtml(s.id);
                    const opts = [];
                    if (s.hasPractice) opts.push(`<option value="#s=${sid}&m=practice|افتح Practice (${name}) ←">زر يفتح: ${full} · Practice</option>`);
                    if (s.hasMock) opts.push(`<option value="#s=${sid}&m=mock|افتح Mock Exam (${name}) ←">زر يفتح: ${full} · Mock Exam</option>`);
                    if (s.hasMidterm) opts.push(`<option value="#s=${sid}&m=midterm|افتح امتحان الميدتيرم (${name}) ←">زر يفتح: ${full} · امتحان الميدتيرم</option>`);
                    if (s.hasSheet) opts.push(`<option value="#s=${sid}&m=sheet|افتح ${escapeHtml(s.sheetShortLabelAr || 'الشيت المحلول')} (${name}) ←">زر يفتح: ${full} · ${escapeHtml(s.sheetShortLabelAr || 'الشيت المحلول')}</option>`);
                    opts.push(`<option value="#s=${sid}&m=${s.hasHub ? 'hub' : 'curriculum'}|ادخل مادة ${name} ←">زر يفتح: مادة ${full}</option>`);
                    return opts.join('');
                  }).join('')}
                </select>
                <button id="ownerAnnSubmitBtn" class="btn-sm btn-primary" type="submit">📢 نشر الإشعار للدفعة الآن ←</button>
              </div>
              <div id="ownerAnnStatus" class="hidden"></div>
            </form>
            <div id="ownerAnnList" class="owner-list" style="margin-top:12px;"></div>
          </div>

          <div id="ownerDbUsageBox" class="owner-section-box"></div>

          <div class="owner-section-box">
            <h4>إعدادات الأمان والخصوصية</h4>
            <div id="ownerMustChangePwAlert" class="owner-oneshot-warning hidden">⚠️ حسابك يستخدم كلمة سر مؤقتة. يُنصح بتغييرها فوراً لكلمة سر قوية (10 حروف على الأقل).</div>
            <div class="owner-settings-row">
              <label class="owner-check-row owner-ignore-row">
                <input id="ownerIgnoreSelfChk" type="checkbox" />
                <span>استثناء جهازي أنا من حساب الزيارات والدقائق والأحداث (موصى به)</span>
              </label>
              <button id="ownerToggleChangePinBtn" class="btn-sm btn-outline" type="button">🔑 تغيير كلمة السر</button>
            </div>
            <div id="ownerChangePinBox" class="owner-change-pin-box hidden">
              <form id="ownerChangePinForm" class="owner-change-pin-form" autocomplete="off">
                <input id="ownerCurrentPinInput" type="password" autocomplete="off" maxlength="128" placeholder="كلمة السر الحالية للتأكيد..." dir="ltr" />
                <input id="ownerNewPinInput" type="password" autocomplete="off" minlength="10" maxlength="128" placeholder="كلمة السر الجديدة (10 حروف أو أرقام على الأقل)..." dir="ltr" />
                <button class="btn-sm btn-primary" type="submit">حفظ كلمة السر الجديدة</button>
              </form>
              <div id="ownerChangePinStatus" class="hidden"></div>
            </div>
          </div>
        </div>

        <!-- Owner-Only Multi-Admin, 1-Shot Lockout & Audit Log Panel -->
        <div id="ownerPanelSecurity" class="owner-tab-panel hidden" data-panel="security"></div>
      </div>

      <!-- Per-User Full Study Profile & Live Timeline Drawer -->
      <div id="ownerVisitorDrawerBackdrop" class="owner-visitor-drawer-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="ownerVisitorDrawerTitle">
        <div class="owner-visitor-drawer">
          <div class="owner-drawer-head">
            <div>
              <div class="owner-head-badges">
                <span class="owner-secret-badge">ملف مستخدم تفصيلي</span>
                <span id="ownerVisitorDrawerLivePill" class="owner-live-chip">تحديث تلقائي كل 5ث</span>
              </div>
              <h4 id="ownerVisitorDrawerTitle">ملف المستخدم</h4>
            </div>
            <div class="owner-drawer-head-actions">
              <button id="ownerVisitorDrawerRefreshBtn" class="btn-sm btn-outline" type="button">↻ تحديث الآن</button>
              <button id="ownerVisitorDrawerCloseBtn" class="icon-btn" type="button" aria-label="إغلاق ملف المستخدم">✕</button>
            </div>
          </div>
          <div id="ownerVisitorDrawerBody" class="owner-drawer-body"></div>
        </div>
      </div>
    `;

    modalEl.rangeGroup = document.getElementById('ownerRangeGroup');
    modalEl.lastUpdatedText = document.getElementById('ownerLastUpdated');
    modalEl.refreshBtn = document.getElementById('ownerRefreshBtn');
    modalEl.exportCsvBtn = document.getElementById('ownerExportCsvBtn');
    modalEl.exportJsonBtn = document.getElementById('ownerExportJsonBtn');
    modalEl.lockOutBtn = document.getElementById('ownerLockOutBtn');
    modalEl.tabNav = document.getElementById('ownerTabNav');
    modalEl.tabLivePill = document.getElementById('ownerTabLivePill');
    modalEl.tabVisitorsPill = document.getElementById('ownerTabVisitorsPill');
    modalEl.tabRatingsPill = document.getElementById('ownerTabRatingsPill');
    modalEl.tabExamsPill = document.getElementById('ownerTabExamsPill');
    modalEl.tabUnreadPill = document.getElementById('ownerTabUnreadPill');
    modalEl.tabSecurityBtn = document.getElementById('ownerTabSecurityBtn');
    modalEl.panelOverview = document.getElementById('ownerPanelOverview');
    modalEl.panelLive = document.getElementById('ownerPanelLive');
    modalEl.panelVisitors = document.getElementById('ownerPanelVisitors');
    modalEl.panelExams = document.getElementById('ownerPanelExams');
    modalEl.panelRatings = document.getElementById('ownerPanelRatings');
    modalEl.visitorsFilterGroup = document.getElementById('ownerVisitorsFilterGroup');
    modalEl.visitorsSortGroup = document.getElementById('ownerVisitorsSortGroup');
    modalEl.visitorsSearchInput = document.getElementById('ownerVisitorsSearchInput');
    modalEl.visitorsList = document.getElementById('ownerVisitorsList');
    modalEl.visitorsCountNote = document.getElementById('ownerVisitorsCountNote');
    modalEl.visitorDrawerBackdrop = document.getElementById('ownerVisitorDrawerBackdrop');
    modalEl.visitorDrawerTitle = document.getElementById('ownerVisitorDrawerTitle');
    modalEl.visitorDrawerLivePill = document.getElementById('ownerVisitorDrawerLivePill');
    modalEl.visitorDrawerRefreshBtn = document.getElementById('ownerVisitorDrawerRefreshBtn');
    modalEl.visitorDrawerBody = document.getElementById('ownerVisitorDrawerBody');
    modalEl.visitorDrawerCloseBtn = document.getElementById('ownerVisitorDrawerCloseBtn');
    modalEl.panelContent = document.getElementById('ownerPanelContent');
    modalEl.panelQuiz = document.getElementById('ownerPanelQuiz');
    modalEl.panelDevices = document.getElementById('ownerPanelDevices');
    modalEl.panelInbox = document.getElementById('ownerPanelInbox');
    modalEl.panelSecurity = document.getElementById('ownerPanelSecurity');
    modalEl.chatVaultBox = document.getElementById('adminChatVaultBox');
    modalEl.chatWorkspace = document.getElementById('adminChatWorkspace');
    modalEl.chatThreadsList = document.getElementById('adminChatThreadsList');
    modalEl.chatActiveBox = document.getElementById('adminChatActiveBox');
    modalEl.chatActiveHead = document.getElementById('adminChatActiveHead');
    modalEl.chatActiveStream = document.getElementById('adminChatActiveStream');
    modalEl.chatReplyForm = document.getElementById('adminChatReplyForm');
    modalEl.chatReplyInput = document.getElementById('adminChatReplyInput');
    modalEl.chatReplyImgInput = document.getElementById('adminChatReplyImgInput');
    modalEl.chatReplyImgWrap = document.getElementById('adminChatReplyImgWrap');
    modalEl.chatReplyImgPreview = document.getElementById('adminChatReplyImgPreview');
    modalEl.chatReplyImgClear = document.getElementById('adminChatReplyImgClear');
    modalEl.chatReplyResolveChk = document.getElementById('adminChatReplyResolveChk');
    modalEl.chatReplySendBtn = document.getElementById('adminChatReplySendBtn');
    modalEl.chatReplyStatus = document.getElementById('adminChatReplyStatus');
    modalEl.chatFilterGroup = document.getElementById('adminChatFilterGroup');
    modalEl.chatRefreshBtn = document.getElementById('adminChatRefreshBtn');
    modalEl.annForm = document.getElementById('ownerAnnForm');
    modalEl.annTitleInput = document.getElementById('ownerAnnTitle');
    modalEl.annMsgInput = document.getElementById('ownerAnnMessage');
    modalEl.annStyleSelect = document.getElementById('ownerAnnStyle');
    modalEl.annTargetSelect = document.getElementById('ownerAnnTarget');
    modalEl.annSubmitBtn = document.getElementById('ownerAnnSubmitBtn');
    modalEl.annStatus = document.getElementById('ownerAnnStatus');
    modalEl.annList = document.getElementById('ownerAnnList');
    modalEl.fbFilterGroup = document.getElementById('ownerFbFilterGroup');
    modalEl.feedbackList = document.getElementById('ownerFeedbackList');
    modalEl.dbUsageBox = document.getElementById('ownerDbUsageBox');
    modalEl.toggleChangePinBtn = document.getElementById('ownerToggleChangePinBtn');
    modalEl.changePinBox = document.getElementById('ownerChangePinBox');
    modalEl.changePinForm = document.getElementById('ownerChangePinForm');
    modalEl.currentPinInput = document.getElementById('ownerCurrentPinInput');
    modalEl.newPinInput = document.getElementById('ownerNewPinInput');
    modalEl.changePinStatus = document.getElementById('ownerChangePinStatus');
    modalEl.ignoreSelfChk = document.getElementById('ownerIgnoreSelfChk');

    if (modalEl.rangeGroup) {
      modalEl.rangeGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-owner-range]');
        if (!btn || !activeOwnerToken) return;
        activeRange = btn.dataset.ownerRange;
        modalEl.rangeGroup.querySelectorAll('[data-owner-range]').forEach((b) => {
          b.classList.toggle('active', b.dataset.ownerRange === activeRange);
        });
        fetchAnalyticsWithToken(activeOwnerToken, false);
      });
    }
    if (modalEl.tabNav) {
      modalEl.tabNav.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-owner-tab]');
        if (!btn) return;
        switchOwnerTab(btn.dataset.ownerTab);
      });
    }
    if (modalEl.visitorsFilterGroup) {
      modalEl.visitorsFilterGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-vfilter]');
        if (!btn || !latestData) return;
        activeVisitorFilter = btn.dataset.vfilter;
        visitorsVisibleLimit = 60;
        modalEl.visitorsFilterGroup.querySelectorAll('[data-vfilter]').forEach((b) => {
          b.classList.toggle('active', b.dataset.vfilter === activeVisitorFilter);
        });
        renderVisitorsTab(latestData);
      });
    }
    if (modalEl.visitorsSortGroup) {
      modalEl.visitorsSortGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-vsort]');
        if (!btn || !latestData) return;
        activeVisitorSort = btn.dataset.vsort;
        visitorsVisibleLimit = 60;
        modalEl.visitorsSortGroup.querySelectorAll('[data-vsort]').forEach((b) => {
          b.classList.toggle('active', b.dataset.vsort === activeVisitorSort);
        });
        renderVisitorsTab(latestData);
      });
    }
    if (modalEl.visitorsSearchInput) {
      modalEl.visitorsSearchInput.value = visitorSearchQuery;
      modalEl.visitorsSearchInput.addEventListener('input', () => {
        visitorSearchQuery = modalEl.visitorsSearchInput.value || '';
        visitorsVisibleLimit = 60;
        if (latestData) renderVisitorsTab(latestData);
      });
    }
    if (modalEl.visitorsList) {
      modalEl.visitorsList.addEventListener('click', (e) => {
        const moreBtn = e.target.closest('[data-visitors-more]');
        if (!moreBtn || !latestData) return;
        const val = moreBtn.dataset.visitorsMore;
        visitorsVisibleLimit = val === 'all' ? 5000 : visitorsVisibleLimit + Number(val || 60);
        renderVisitorsTab(latestData);
      });
    }
    if (modalEl.panelOverview) {
      modalEl.panelOverview.addEventListener('click', (e) => {
        if (e.target.closest('[data-jump-range-all]') && activeOwnerToken) {
          activeRange = 'all';
          if (modalEl.rangeGroup) {
            modalEl.rangeGroup.querySelectorAll('[data-owner-range]').forEach((b) => {
              b.classList.toggle('active', b.dataset.ownerRange === 'all');
            });
          }
          fetchAnalyticsWithToken(activeOwnerToken, false);
        }
      });
    }
    if (modalEl.visitorDrawerCloseBtn) {
      modalEl.visitorDrawerCloseBtn.addEventListener('click', closeVisitorDrawer);
    }
    if (modalEl.visitorDrawerRefreshBtn) {
      modalEl.visitorDrawerRefreshBtn.addEventListener('click', () => refreshOpenVisitorProfile(false));
    }
    if (modalEl.visitorDrawerBackdrop) {
      modalEl.visitorDrawerBackdrop.addEventListener('click', (e) => {
        if (e.target === modalEl.visitorDrawerBackdrop) closeVisitorDrawer();
      });
    }
    if (modalEl.visitorDrawerBody) {
      modalEl.visitorDrawerBody.addEventListener('click', (e) => {
        const sessCard = e.target.closest('[data-drawer-select-session]');
        if (sessCard) {
          const sid = sessCard.dataset.drawerSelectSession;
          activeDrawerSessionFilter = activeDrawerSessionFilter === sid ? 'all' : sid;
          renderDrawerTimelineOnly(0);
          return;
        }
        if (e.target.closest('[data-drawer-clear-session]')) {
          activeDrawerSessionFilter = 'all';
          renderDrawerTimelineOnly(0);
          return;
        }
        const evBtn = e.target.closest('[data-drawer-ev-filter]');
        if (evBtn) {
          activeDrawerEventFilter = evBtn.dataset.drawerEvFilter || 'all';
          renderDrawerTimelineOnly(0);
          return;
        }
        const jumpChatBtn = e.target.closest('[data-drawer-jump-chat]');
        if (jumpChatBtn) {
          const tid = jumpChatBtn.dataset.drawerJumpChat;
          closeVisitorDrawer();
          switchOwnerTab('inbox');
          if (tid) {
            activeAdminThreadId = tid;
            fetchAdminChats();
          }
        }
      });
      modalEl.visitorDrawerBody.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'drawerTimelineSearch') {
          activeDrawerSearch = e.target.value || '';
          renderDrawerTimelineOnly(0);
        }
      });
    }
    // Unified click delegation across all tabs + drawer for Inspect Profile & Block/Unblock
    if (!modalEl.dashView.dataset.visitorEventsBound) {
      modalEl.dashView.dataset.visitorEventsBound = '1';
      modalEl.dashView.addEventListener('click', (e) => {
        const inspectBtn = e.target.closest('[data-inspect-visitor]');
        if (inspectBtn) {
          const vid = inspectBtn.dataset.inspectVisitor;
          if (vid) openVisitorProfile(vid);
          return;
        }
        const blockBtn = e.target.closest('[data-toggle-block-visitor]');
        if (blockBtn) {
          const vid = blockBtn.dataset.toggleBlockVisitor;
          const shouldBlock = blockBtn.dataset.blockState === '1';
          if (vid) toggleBlockVisitor(vid, shouldBlock, blockBtn);
        }
      });
    }
    if (modalEl.panelOverview) {
      modalEl.panelOverview.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-daily-metric]');
        if (!btn || !latestData) return;
        activeDailyMetric = btn.dataset.dailyMetric;
        renderOverviewTab(latestData);
      });
    }
    if (modalEl.annForm) {
      modalEl.annForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!activeOwnerToken) return;
        const title = (modalEl.annTitleInput ? modalEl.annTitleInput.value : '').trim();
        const msg = (modalEl.annMsgInput ? modalEl.annMsgInput.value : '').trim();
        const style = modalEl.annStyleSelect ? modalEl.annStyleSelect.value : 'modal';
        const targetRaw = modalEl.annTargetSelect ? modalEl.annTargetSelect.value : '';
        const [actionRoute, actionLabel] = targetRaw ? targetRaw.split('|') : ['', ''];
        if (title.length < 2 || msg.length < 2) {
          if (modalEl.annStatus) {
            modalEl.annStatus.textContent = 'من فضلك اكتب عنوان ونص الإشعار أولاً.';
            modalEl.annStatus.className = 'owner-pin-error';
          }
          return;
        }
        if (modalEl.annSubmitBtn) {
          modalEl.annSubmitBtn.disabled = true;
          modalEl.annSubmitBtn.textContent = 'جاري النشر...';
        }
        try {
          const res = await callRpc('publish_announcement_v1', {
            p_token: activeOwnerToken,
            p_title: title,
            p_message: msg,
            p_display_style: style,
            p_action_route: actionRoute || '',
            p_action_label: actionLabel || ''
          }, false);
          if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
            return;
          }
          if (res && res.ok) {
            if (modalEl.annTitleInput) modalEl.annTitleInput.value = '';
            if (modalEl.annMsgInput) modalEl.annMsgInput.value = '';
            if (modalEl.annTargetSelect) modalEl.annTargetSelect.value = '';
            if (modalEl.annStatus) {
              modalEl.annStatus.textContent = '✓ تم نشر الإشعار للدفعة بنجاح! سيظهر تلقائياً لكل طالب يفتح الموقع.';
              modalEl.annStatus.className = 'owner-pin-success';
            }
            fetchOwnerAnnouncements();
          } else if (modalEl.annStatus) {
            modalEl.annStatus.textContent = 'تعذر نشر الإشعار. حاول مرة أخرى.';
            modalEl.annStatus.className = 'owner-pin-error';
          }
        } catch (_) {
          if (modalEl.annStatus) {
            modalEl.annStatus.textContent = 'حدث خطأ في الاتصال بالخادم.';
            modalEl.annStatus.className = 'owner-pin-error';
          }
        } finally {
          if (modalEl.annSubmitBtn) {
            modalEl.annSubmitBtn.disabled = false;
            modalEl.annSubmitBtn.textContent = '📢 نشر الإشعار للدفعة الآن ←';
          }
        }
      });
    }
    if (modalEl.annList) {
      modalEl.annList.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-ann-act]');
        if (!btn || !activeOwnerToken) return;
        const action = btn.dataset.annAct;
        const id = Number(btn.dataset.annId);
        if (action === 'delete' && !confirm('هل تريد حذف هذا الإشعار نهائياً؟')) return;
        btn.disabled = true;
        try {
          const res = await callRpc('manage_announcement_v1', { p_token: activeOwnerToken, p_id: id, p_action: action }, false);
          if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
            return;
          }
          await fetchOwnerAnnouncements();
        } catch (_) {
          btn.disabled = false;
        }
      });
    }
    if (modalEl.fbFilterGroup) {
      modalEl.fbFilterGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-fb-filter]');
        if (!btn || !latestData) return;
        activeFbFilter = btn.dataset.fbFilter;
        modalEl.fbFilterGroup.querySelectorAll('[data-fb-filter]').forEach((b) => {
          b.classList.toggle('active', b.dataset.fbFilter === activeFbFilter);
        });
        renderInboxAndDbTab(latestData);
      });
    }
    if (modalEl.feedbackList) {
      modalEl.feedbackList.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-fb-act]');
        if (!btn || !activeOwnerToken) return;
        const action = btn.dataset.fbAct;
        const id = Number(btn.dataset.fbId);
        if (action === 'delete' && !confirm('هل تريد حذف هذه الرسالة من الأرشيف نهائياً؟')) return;
        btn.disabled = true;
        try {
          const res = await callRpc('manage_student_feedback_v2', { p_token: activeOwnerToken, p_id: id, p_action: action }, false);
          if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
            return;
          }
          await fetchAnalyticsWithToken(activeOwnerToken, true);
        } catch (_) {
          btn.disabled = false;
        }
      });
    }
    if (modalEl.refreshBtn) {
      modalEl.refreshBtn.addEventListener('click', () => {
        if (activeOwnerToken) fetchAnalyticsWithToken(activeOwnerToken, false);
      });
    }
    if (modalEl.exportCsvBtn) modalEl.exportCsvBtn.addEventListener('click', exportCsvReport);
    if (modalEl.exportJsonBtn) modalEl.exportJsonBtn.addEventListener('click', exportJsonReport);
    if (modalEl.lockOutBtn) {
      modalEl.lockOutBtn.addEventListener('click', () => {
        destroyDashboardSession(true, false);
        if (modalEl.pinInput) setTimeout(() => modalEl.pinInput.focus(), 40);
      });
    }
    if (modalEl.ignoreSelfChk) {
      modalEl.ignoreSelfChk.checked = isOwnerIgnored();
      modalEl.ignoreSelfChk.addEventListener('change', () => {
        setOwnerIgnored(modalEl.ignoreSelfChk.checked);
      });
    }
    if (modalEl.toggleChangePinBtn && modalEl.changePinBox) {
      modalEl.toggleChangePinBtn.addEventListener('click', () => {
        modalEl.changePinBox.classList.toggle('hidden');
        if (modalEl.changePinStatus) modalEl.changePinStatus.classList.add('hidden');
        if (!modalEl.changePinBox.classList.contains('hidden')) {
          if (modalEl.currentPinInput) modalEl.currentPinInput.value = '';
          if (modalEl.newPinInput) modalEl.newPinInput.value = '';
          if (modalEl.currentPinInput) modalEl.currentPinInput.focus();
        }
      });
    }
    if (modalEl.changePinForm) {
      modalEl.changePinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!activeOwnerToken) return;
        const curPin = (modalEl.currentPinInput ? modalEl.currentPinInput.value : '').trim();
        const newPin = (modalEl.newPinInput ? modalEl.newPinInput.value : '').trim();
        if (!curPin) {
          modalEl.changePinStatus.textContent = 'أدخل كلمة السر الحالية أولاً للتأكيد.';
          modalEl.changePinStatus.className = 'owner-pin-error';
          return;
        }
        if (newPin.length < 10) {
          modalEl.changePinStatus.textContent = 'كلمة السر الجديدة يجب أن تكون 10 حروف أو أرقام على الأقل.';
          modalEl.changePinStatus.className = 'owner-pin-error';
          return;
        }
        try {
          const res = await callRpc('admin_change_password_v1', {
            p_token: activeOwnerToken,
            p_current_password: curPin,
            p_new_password: newPin
          }, false);
          if (res && res.ok) {
            if (activeAdminProfile) activeAdminProfile.must_change_password = false;
            const alertEl = document.getElementById('ownerMustChangePwAlert');
            if (alertEl) alertEl.classList.add('hidden');
            if (modalEl.currentPinInput) modalEl.currentPinInput.value = '';
            if (modalEl.newPinInput) modalEl.newPinInput.value = '';
            modalEl.changePinStatus.textContent = '✓ تم تغيير كلمة السر وحفظها مشفّراً وإغلاق أي جلسات أخرى بنجاح!';
            modalEl.changePinStatus.className = 'owner-pin-success';
          } else if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
          } else if (res && res.error === 'INVALID_CURRENT_PASSWORD') {
            destroyDashboardSession(false, false);
            if (modalEl.pinError) {
              modalEl.pinError.textContent = 'كلمة السر الحالية غير صحيحة — تم إنهاء الجلسة فوراً للحماية. سجّل دخولك مجدداً.';
              modalEl.pinError.classList.remove('hidden');
            }
          } else {
            modalEl.changePinStatus.textContent = 'تعذر تغيير كلمة السر. يجب أن تكون بين 10 و 128 حرفاً.';
            modalEl.changePinStatus.className = 'owner-pin-error';
          }
        } catch (_) {
          modalEl.changePinStatus.textContent = 'حدث خطأ في الاتصال. حاول مرة أخرى.';
          modalEl.changePinStatus.className = 'owner-pin-error';
        }
      });
    }

    // Bind E2EE Admin Chat & Filter Events
    bindAdminChatEvents();
  }

  // =========================================================================
  // E2EE v2 ADMIN VAULT (P-384 + ECDSA Signatures + 5m Auto-Lock) & CHAT ENGINE
  // =========================================================================
  function adminCrypto() {
    return window.MNU_CHAT_CRYPTO || null;
  }

  function renderVaultSetupCard(isUpgrade) {
    modalEl.chatVaultBox.innerHTML = `
      <h5>${isUpgrade ? '⬆️ ترقية خزنة التشفير إلى الجيل الثاني (P-384 + التوقيع الرقمي ECDSA)' : '🔐 إعداد خزنة التشفير الجيل الثاني (P-384 + التوقيع الرقمي)'}</h5>
      <p class="owner-row-meta">${
        isUpgrade
          ? 'خزنتك الحالية تستخدم الجيل الأول (P-256). اضغط أدناه لترقيتها فوراً إلى تشفير P-384 + توقيع رقمي ECDSA + AAD + PBKDF2-SHA-512 (600,000 دورة).'
          : 'أنشئ <strong>كلمة سر خزنة التشفير</strong> (10 حروف على الأقل — منفصلة عن كلمة سر الدخول ومستحيل وصولها للخادم). يُشفّر مفتاح التشفير ومفتاح التوقيع الرقمي داخل متصفحك فقط.'
      }</p>
      <form id="adminVaultSetupForm" class="e2ee-vault-form" autocomplete="off">
        <input id="adminVaultPass1" type="password" minlength="10" maxlength="128" placeholder="كلمة سر خزنة التشفير (10 حروف على الأقل)..." dir="ltr" required />
        <input id="adminVaultPass2" type="password" minlength="10" maxlength="128" placeholder="تأكيد كلمة سر خزنة التشفير..." dir="ltr" required />
        <button class="btn-sm btn-primary" type="submit">${isUpgrade ? 'ترقية وتفعيل الجيل الثاني ←' : 'إنشاء وتفعيل مفاتيح التشفير ←'}</button>
      </form>
      <div id="adminVaultStatus" class="hidden"></div>
    `;
    const f = document.getElementById('adminVaultSetupForm');
    if (f) {
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const C = adminCrypto();
        const p1 = (document.getElementById('adminVaultPass1') || {}).value || '';
        const p2 = (document.getElementById('adminVaultPass2') || {}).value || '';
        const st = document.getElementById('adminVaultStatus');
        if (!C) return;
        if (p1.length < 10) {
          if (st) { st.textContent = 'استخدم 10 حروف أو أرقام على الأقل.'; st.className = 'owner-pin-error'; }
          return;
        }
        if (p1 !== p2) {
          if (st) { st.textContent = 'كلمتا السر غير متطابقتين.'; st.className = 'owner-pin-error'; }
          return;
        }
        const btn = f.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'جاري توليد مفاتيح P-384...'; }
        try {
          const bundle = await C.generateIdentityBundle();
          const backup = await C.wrapVaultBundleV2(bundle, p1, activeAdminProfile.username, C.DEFAULT_KDF_ITERS);
          const res = await callRpc('admin_set_e2ee_keys_v2', {
            p_token: activeOwnerToken,
            p_public_key_jwk: bundle.publicKeyJwk,
            p_sign_public_key_jwk: bundle.signPublicKeyJwk,
            p_enc_private_key: backup.enc_private_key,
            p_key_kdf_salt: backup.key_kdf_salt,
            p_key_kdf_iters: backup.key_kdf_iters,
            p_crypto_version: 2
          }, false);
          if (res && res.ok) {
            activeAdminProfile.has_e2ee_key = true;
            activeAdminProfile.crypto_version = 2;
            activeAdminProfile.public_key_jwk = bundle.publicKeyJwk;
            activeAdminProfile.sign_public_key_jwk = bundle.signPublicKeyJwk;
            activeAdminProfile.enc_private_key = backup.enc_private_key;
            activeAdminProfile.key_kdf_salt = backup.key_kdf_salt;
            activeAdminProfile.key_kdf_iters = backup.key_kdf_iters;
            unlockedKeyHandles = await C.importRuntimePrivateHandles(bundle);
            resetVaultIdleTimer();
            renderChatVaultSection();
            await fetchAdminChats();
          } else if (st) {
            st.textContent = 'تعذر حفظ مفاتيح التشفير.';
            st.className = 'owner-pin-error';
          }
        } catch (_) {
          if (st) { st.textContent = 'حدث خطأ أثناء توليد مفاتيح التشفير.'; st.className = 'owner-pin-error'; }
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = isUpgrade ? 'ترقية وتفعيل الجيل الثاني ←' : 'إنشاء وتفعيل مفاتيح التشفير ←'; }
        }
      });
    }
  }

  function renderChatVaultSection() {
    if (!modalEl.chatVaultBox || !modalEl.chatWorkspace || !activeAdminProfile) return;
    const isV2 = Number(activeAdminProfile.crypto_version || 1) >= 2 && Boolean(activeAdminProfile.sign_public_key_jwk);

    if (unlockedKeyHandles && unlockedKeyHandles.signKey) {
      modalEl.chatVaultBox.classList.add('hidden');
      modalEl.chatVaultBox.innerHTML = '';
      modalEl.chatWorkspace.classList.remove('hidden');
      return;
    }

    modalEl.chatWorkspace.classList.add('hidden');
    modalEl.chatVaultBox.classList.remove('hidden');

    if (!activeAdminProfile.has_e2ee_key || !isV2) {
      renderVaultSetupCard(Boolean(activeAdminProfile.has_e2ee_key));
      return;
    }

    modalEl.chatVaultBox.innerHTML = `
      <h5>🔓 افتح خزنة التشفير الجيل الثاني (P-384 + التوقيع الرقمي)</h5>
      <p class="owner-row-meta">أدخل <strong>كلمة سر خزنة التشفير</strong> لاستيراد مفاتيحك غير القابلة للاستخراج داخل الذاكرة (تُقفل تلقائياً بعد 5 دقائق خمول أو عند الإغلاق).</p>
      <form id="adminVaultUnlockForm" class="e2ee-vault-form" autocomplete="off">
        <input id="adminVaultUnlockPass" type="password" maxlength="128" placeholder="كلمة سر خزنة التشفير..." dir="ltr" required />
        <button class="btn-sm btn-primary" type="submit">فتح الخزنة 🔓</button>
      </form>
      <div id="adminVaultStatus" class="hidden"></div>
    `;
    const uf = document.getElementById('adminVaultUnlockForm');
    if (uf) {
      uf.addEventListener('submit', async (e) => {
        e.preventDefault();
        const C = adminCrypto();
        const pass = (document.getElementById('adminVaultUnlockPass') || {}).value || '';
        const st = document.getElementById('adminVaultStatus');
        if (!C || !pass) return;
        const btn = uf.querySelector('button[type="submit"]');
        if (btn) { btn.disabled = true; btn.textContent = 'جاري فك التشفير...'; }
        try {
          const bundle = await C.unwrapVaultBundle(
            activeAdminProfile.enc_private_key,
            pass,
            activeAdminProfile.key_kdf_salt,
            activeAdminProfile.key_kdf_iters,
            activeAdminProfile.crypto_version || 1,
            activeAdminProfile.username
          );
          unlockedKeyHandles = await C.importRuntimePrivateHandles(bundle);
          resetVaultIdleTimer();
          renderChatVaultSection();
          await fetchAdminChats();
        } catch (_) {
          if (st) { st.textContent = 'كلمة سر خزنة التشفير غير صحيحة.'; st.className = 'owner-pin-error'; }
        } finally {
          if (btn) { btn.disabled = false; btn.textContent = 'فتح الخزنة 🔓'; }
        }
      });
    }
  }

  function bindAdminChatEvents() {
    if (modalEl.chatRefreshBtn) modalEl.chatRefreshBtn.addEventListener('click', fetchAdminChats);
    if (modalEl.chatFilterGroup) {
      modalEl.chatFilterGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-cfilter]');
        if (!btn) return;
        activeChatFilter = btn.dataset.cfilter;
        modalEl.chatFilterGroup.querySelectorAll('[data-cfilter]').forEach((b) => {
          b.classList.toggle('active', b.dataset.cfilter === activeChatFilter);
        });
        renderAdminChatThreads();
      });
    }
    if (modalEl.chatThreadsList) {
      modalEl.chatThreadsList.addEventListener('click', (e) => {
        const card = e.target.closest('[data-admin-thread-id]');
        if (!card) return;
        resetVaultIdleTimer();
        activeAdminThreadId = card.dataset.adminThreadId;
        clearPendingAdminImage();
        renderAdminChatThreads();
        renderAdminActiveThread();
      });
    }
    if (modalEl.chatActiveHead) {
      modalEl.chatActiveHead.addEventListener('click', async (e) => {
        const actBtn = e.target.closest('[data-chat-act]');
        if (!actBtn || !activeOwnerToken || !activeAdminThreadId) return;
        const action = actBtn.dataset.chatAct;
        if (action === 'delete' && !confirm('هل تريد حذف هذه المحادثة المشفّرة وصورها نهائياً من قاعدة البيانات والتخزين؟')) return;
        actBtn.disabled = true;
        try {
          if (action === 'delete') {
            const C = adminCrypto();
            await C.deleteThreadAtomicOwner({
              supabaseUrl: baseUrl(),
              apiKey: apiKey(),
              threadId: activeAdminThreadId,
              adminToken: activeOwnerToken
            });
            activeAdminThreadId = null;
            lastRenderedAdminChatSig = '';
            await fetchAdminChats();
            return;
          }
          const res = await callRpc('admin_manage_chat_thread_v1', {
            p_token: activeOwnerToken,
            p_thread_id: activeAdminThreadId,
            p_action: action
          }, false);
          if (res && res.ok) {
            lastRenderedAdminChatSig = '';
            await fetchAdminChats();
          }
        } catch (_) {
          actBtn.disabled = false;
        }
      });
    }
    if (modalEl.chatReplyImgInput) {
      modalEl.chatReplyImgInput.addEventListener('change', async () => {
        const C = adminCrypto();
        const file = modalEl.chatReplyImgInput.files && modalEl.chatReplyImgInput.files[0];
        if (!C || !file) return;
        resetVaultIdleTimer();
        try {
          if (modalEl.chatReplyStatus) {
            modalEl.chatReplyStatus.textContent = 'جاري ضغط الصورة ومسح بياناتها للتشفير...';
            modalEl.chatReplyStatus.className = 'owner-pin-success';
          }
          const clean = await C.prepareSanitizedImage(file);
          clearPendingAdminImage();
          const url = URL.createObjectURL(new Blob([clean.bytes], { type: clean.mime }));
          pendingAdminReplyImage = clean;
          if (modalEl.chatReplyImgPreview) {
            modalEl.chatReplyImgPreview.src = url;
            modalEl.chatReplyImgPreview.dataset.objUrl = url;
          }
          if (modalEl.chatReplyImgWrap) modalEl.chatReplyImgWrap.classList.remove('hidden');
          if (modalEl.chatReplyStatus) {
            modalEl.chatReplyStatus.textContent = `✓ تم تجهيز الصورة (${Math.round(clean.sizeBytes / 1024)} KB).`;
            modalEl.chatReplyStatus.className = 'owner-pin-success';
          }
        } catch (_) {
          if (modalEl.chatReplyStatus) {
            modalEl.chatReplyStatus.textContent = 'تعذر قراءة الصورة أو حجمها كبير جداً.';
            modalEl.chatReplyStatus.className = 'owner-pin-error';
          }
        }
      });
    }
    if (modalEl.chatReplyImgClear) modalEl.chatReplyImgClear.addEventListener('click', clearPendingAdminImage);
    if (modalEl.chatReplyForm) {
      modalEl.chatReplyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const C = adminCrypto();
        const t = activeChatThreads.find((x) => x.id === activeAdminThreadId);
        const msg = (modalEl.chatReplyInput ? modalEl.chatReplyInput.value : '').trim();
        if (!C || !t || !activeOwnerToken || !unlockedKeyHandles || !unlockedKeyHandles.signKey) return;
        resetVaultIdleTimer();
        if (!msg && !pendingAdminReplyImage) {
          if (modalEl.chatReplyStatus) {
            modalEl.chatReplyStatus.textContent = 'اكتب رداً أو أرفق صورة.';
            modalEl.chatReplyStatus.className = 'owner-pin-error';
          }
          return;
        }
        if (modalEl.chatReplySendBtn) {
          modalEl.chatReplySendBtn.disabled = true;
          modalEl.chatReplySendBtn.textContent = '🔒 جاري التشفير والتوقيع...';
        }
        try {
          const recipients = [
            { keyId: 'student', publicKeyJwk: t.student_pub_key_jwk },
            ...activeChatAdmins.map((a) => ({ keyId: a.id, publicKeyJwk: a.public_key_jwk }))
          ];
          const enc = await C.encryptAndSignMessage({
            plaintext: msg,
            recipients,
            imageBytes: pendingAdminReplyImage ? pendingAdminReplyImage.bytes : null,
            threadTokenHash: t.thread_token_hash || '',
            senderRole: activeAdminProfile.role,
            signPrivateKey: unlockedKeyHandles
          });
          const res = await callRpc('admin_send_chat_message_v2', {
            p_token: activeOwnerToken,
            p_thread_id: t.id,
            p_ciphertext_b64: enc.ciphertext_b64,
            p_iv_b64: enc.iv_b64,
            p_wrapped_keys: enc.wrapped_keys,
            p_signature_b64: enc.signature_b64,
            p_has_image: enc.has_image,
            p_image_iv_b64: enc.image_iv_b64,
            p_image_size_bytes: enc.image_size_bytes,
            p_image_sha384_b64: enc.image_sha384_b64,
            p_mark_resolved: Boolean(modalEl.chatReplyResolveChk && modalEl.chatReplyResolveChk.checked),
            p_crypto_version: 2
          }, false);
          if (res && res.ok && res.message_id) {
            if (enc.has_image && enc.imageCipherBytes) {
              await C.uploadEncryptedImage({
                supabaseUrl: baseUrl(),
                apiKey: apiKey(),
                threadId: t.id,
                messageId: res.message_id,
                adminToken: activeOwnerToken,
                cipherBytes: enc.imageCipherBytes
              });
            }
            if (modalEl.chatReplyInput) modalEl.chatReplyInput.value = '';
            clearPendingAdminImage();
            if (modalEl.chatReplyStatus) modalEl.chatReplyStatus.className = 'hidden';
            lastRenderedAdminChatSig = '';
            await fetchAdminChats();
          } else if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
          } else if (modalEl.chatReplyStatus) {
            modalEl.chatReplyStatus.textContent = 'تعذر إرسال الرد المشفّر.';
            modalEl.chatReplyStatus.className = 'owner-pin-error';
          }
        } catch (_) {
          if (modalEl.chatReplyStatus) {
            modalEl.chatReplyStatus.textContent = 'حدث خطأ أثناء تشفير أو رفع الرد.';
            modalEl.chatReplyStatus.className = 'owner-pin-error';
          }
        } finally {
          if (modalEl.chatReplySendBtn) {
            modalEl.chatReplySendBtn.disabled = false;
            modalEl.chatReplySendBtn.textContent = 'إرسال ←';
          }
        }
      });
    }
  }

  async function fetchAdminChats() {
    if (!activeOwnerToken) return;
    try {
      const res = await callRpc('admin_list_chat_threads_v1', { p_token: activeOwnerToken }, false);
      if (!res || res.authorized === false) return;
      activeChatThreads = Array.isArray(res.threads) ? res.threads : [];
      activeChatAdmins = Array.isArray(res.active_admins) ? res.active_admins : [];
      const legacyUnread = (latestData && latestData.feedback && latestData.feedback.unread_count) || 0;
      const chatUnread = Number(res.unread_count || 0);
      if (modalEl.tabUnreadPill) {
        modalEl.tabUnreadPill.textContent = String(chatUnread + legacyUnread);
        modalEl.tabUnreadPill.classList.toggle('is-danger', (chatUnread + legacyUnread) > 0);
      }
      if (unlockedKeyHandles && modalEl.panelInbox && !modalEl.panelInbox.classList.contains('hidden')) {
        const sig = `${activeAdminThreadId || ''}|${activeChatFilter}|` + activeChatThreads
          .map((t) => `${t.id}:${t.status}:${t.category || ''}:${t.subject || ''}:${t.lecture_label || ''}:${t.sender_name_enc ? 1 : 0}:${t.unread_for_admin}:${(t.messages || []).length}:${t.last_message_at}:${(t.messages || []).map((m) => `${m.id}:${m.image_ready ? 1 : 0}:${m.seen_at ? 1 : 0}`).join(',')}`)
          .join(';');
        if (sig !== lastRenderedAdminChatSig) {
          lastRenderedAdminChatSig = sig;
          await renderAdminChatThreads();
          await renderAdminActiveThread();
        }
      }
    } catch (_) {}
  }

  async function renderAdminChatThreads() {
    if (!modalEl.chatThreadsList || !unlockedKeyHandles || !activeAdminProfile) return;
    const C = adminCrypto();
    const list = activeChatThreads.filter((t) => {
      if (activeChatFilter === 'open') return t.status === 'open';
      if (activeChatFilter === 'resolved') return t.status === 'resolved';
      if (activeChatFilter === 'unread') return Number(t.unread_for_admin || 0) > 0;
      return true;
    });
    if (!list.length) {
      modalEl.chatThreadsList.innerHTML = '<div class="owner-empty">لا توجد محادثات مشفّرة مطابقة الآن.</div>';
      return;
    }
    const items = [];
    for (const t of list) {
      const name = t.sender_name_enc
        ? await C.decryptFieldForRecipient(t.sender_name_enc, activeAdminProfile.id, unlockedKeyHandles, t.thread_token_hash || '')
        : '';
      const msgs = Array.isArray(t.messages) ? t.messages : [];
      const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
      let preview = '🔒 رسالة مشفّرة';
      if (lastMsg) {
        try {
          const dec = await C.decryptAndVerifyMessage({
            msg: lastMsg,
            keyId: activeAdminProfile.id,
            myPrivateHandle: unlockedKeyHandles,
            threadTokenHash: t.thread_token_hash || '',
            senderSignPubJwk: lastMsg.sender_sign_pub_key_jwk || null
          });
          preview = dec.ok ? (dec.text || (lastMsg.has_image ? '📷 صورة مشفّرة' : 'رسالة')) : '🔑 بانتظار مشاركة المفتاح من المالك';
        } catch (_) {
          preview = '🔑 بانتظار مشاركة المفتاح';
        }
      }
      const unread = Number(t.unread_for_admin || 0);
      const subj = SUBJECT_SHORT[t.subject] || t.subject || '';
      items.push(`
        <button type="button" class="admin-chat-thread-item ${t.id === activeAdminThreadId ? 'is-selected' : ''} ${unread > 0 ? 'has-unread' : ''}" data-admin-thread-id="${escapeHtml(t.id)}">
          <div class="admin-chat-item-top">
            <strong>${escapeHtml(name || `طالب #${t.visitor_tag}`)}</strong>
            ${unread > 0 ? `<span class="owner-live-chip chip-danger">${unread}</span>` : `<span class="owner-mini-tag">${escapeHtml(t.status === 'resolved' ? 'محلول' : 'نشط')}</span>`}
          </div>
          <div class="admin-chat-item-prev">${escapeHtml(preview.slice(0, 80))}</div>
          <div class="owner-row-meta">${escapeHtml(subj)} · ${escapeHtml(formatAgoAr(Math.max(0, Math.round((Date.now() - new Date(t.last_message_at).getTime()) / 1000))))}</div>
        </button>
      `);
    }
    modalEl.chatThreadsList.innerHTML = items.join('');
  }

  async function hydrateAdminImage(imgWrap, thread, msg, cekKey, isV2) {
    const C = adminCrypto();
    if (!C || !activeOwnerToken || !msg.image_ready || !msg.image_iv_b64 || !cekKey) return;
    const cached = adminImageUrlCache.get(msg.id);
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
        adminToken: activeOwnerToken
      });
      const plainBytes = await C.decryptVerifiedImageBytes({
        cipherBytes,
        cekKey,
        imageIvB64: msg.image_iv_b64,
        threadTokenHash: thread.thread_token_hash || '',
        senderRole: msg.sender_role,
        expectedSha384B64: msg.image_sha384_b64 || '',
        isV2
      });
      const mime = C.detectImageMime(plainBytes);
      if (!mime) throw new Error('INVALID_IMAGE_MAGIC');
      const blobUrl = URL.createObjectURL(new Blob([plainBytes], { type: mime }));
      adminImageUrlCache.set(msg.id, blobUrl);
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
        : '<span class="owner-row-meta">تعذر تحميل أو فك تشفير الصورة</span>';
    }
  }

  async function renderAdminActiveThread() {
    if (!modalEl.chatActiveHead || !modalEl.chatActiveStream || !modalEl.chatReplyForm) return;
    const t = activeChatThreads.find((x) => x.id === activeAdminThreadId);
    if (!t || !unlockedKeyHandles || !activeAdminProfile) {
      modalEl.chatActiveHead.innerHTML = '<span class="owner-row-meta">اختر محادثة من القائمة لفتح الشات وفك تشفير الرسائل والصور</span>';
      modalEl.chatActiveStream.innerHTML = '';
      modalEl.chatReplyForm.classList.add('hidden');
      return;
    }

    const C = adminCrypto();
    const name = t.sender_name_enc
      ? await C.decryptFieldForRecipient(t.sender_name_enc, activeAdminProfile.id, unlockedKeyHandles, t.thread_token_hash || '')
      : '';
    const isOwner = activeAdminProfile.role === 'owner';
    const tech = [DEVICE_LABELS[t.device_type] || t.device_type, OS_LABELS[t.os_family] || t.os_family, BROWSER_LABELS[t.browser_family] || t.browser_family, t.viewport].filter(Boolean).join(' · ');
    const ctx = [SUBJECT_SHORT[t.subject] || t.subject, t.lecture_label].filter(Boolean).join(' · ');

    const msgs = Array.isArray(t.messages) ? t.messages : [];
    const unseenStudentCount = msgs.filter((m) => m.sender_role === 'student' && !m.seen_at).length;
    const hasStudentMsgs = msgs.some((m) => m.sender_role === 'student');

    modalEl.chatActiveHead.innerHTML = `
      <div class="admin-chat-head-info">
        <strong>${escapeHtml(name || `طالب #${t.visitor_tag}`)}</strong>
        <span class="owner-row-meta">${escapeHtml(ctx || 'الرئيسية')} · ${escapeHtml(tech)}</span>
      </div>
      <div class="owner-fb-actions">
        ${
          unseenStudentCount > 0
            ? `<button class="btn-sm btn-primary" type="button" data-chat-act="send_seen" title="إرسال علامة المشاهدة للطالب على رسائله">👁 تأكيد المشاهدة للطالب (${unseenStudentCount})</button>`
            : (hasStudentMsgs ? '<span class="owner-mini-tag">✓✓ أُرسلت المشاهدة</span>' : '')
        }
        <button class="btn-sm btn-outline" type="button" data-inspect-visitor="${escapeHtml(t.visitor_id)}">👤 ملفه</button>
        <button class="btn-sm btn-outline" type="button" data-chat-act="${t.status === 'resolved' ? 'reopen' : 'resolve'}">${t.status === 'resolved' ? '↺ إعادة فتح' : '✅ تم الحل'}</button>
        <button class="btn-sm btn-outline ${t.is_blocked ? '' : 'owner-fb-del'}" type="button" data-toggle-block-visitor="${escapeHtml(t.visitor_id)}" data-block-state="${t.is_blocked ? '0' : '1'}">${t.is_blocked ? 'فك حظر' : 'حظر'}</button>
        ${isOwner ? '<button class="btn-sm btn-outline owner-fb-del" type="button" data-chat-act="delete">🗑</button>' : ''}
      </div>
    `;

    modalEl.chatReplyForm.classList.remove('hidden');
    modalEl.chatActiveStream.innerHTML = '';

    for (const m of msgs) {
      const isStudent = m.sender_role === 'student';
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${isStudent ? 'is-other' : 'is-me'}`;
      const head = document.createElement('div');
      head.className = 'chat-bubble-head';
      head.textContent = isStudent ? (name || `طالب #${t.visitor_tag}`) : (m.sender_admin_name || (m.sender_role === 'owner' ? 'صاحب المنصة' : 'مشرف'));

      let dec = { ok: false, text: '', cekKey: null, sigStatus: 'unverified', isV2: false };
      try {
        dec = await C.decryptAndVerifyMessage({
          msg: m,
          keyId: activeAdminProfile.id,
          myPrivateHandle: unlockedKeyHandles,
          threadTokenHash: t.thread_token_hash || '',
          senderSignPubJwk: m.sender_sign_pub_key_jwk || null
        });
      } catch (_) {
        dec.sigStatus = 'forged';
      }

      if (dec.sigStatus === 'verified') {
        const badge = document.createElement('span');
        badge.className = 'chat-sig-badge is-verified';
        badge.textContent = '✓ موقّع رقمياً';
        head.appendChild(badge);
      } else if (dec.sigStatus === 'forged') {
        const badge = document.createElement('span');
        badge.className = 'chat-sig-badge is-forged';
        badge.textContent = '⚠️ فشل التحقق من التوقيع!';
        head.appendChild(badge);
      }
      bubble.appendChild(head);

      if (m.has_image) {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'chat-bubble-img-wrap';
        imgWrap.innerHTML = dec.ok && m.image_ready
          ? '<span class="owner-row-meta">جاري فك تشفير الصورة والتحقق من بصمتها...</span>'
          : (dec.ok ? '<span class="owner-row-meta">الصورة غير مكتملة</span>' : '<span class="owner-row-meta">🔑 بانتظار مشاركة مفتاح هذه الرسالة</span>');
        bubble.appendChild(imgWrap);
        if (dec.ok && m.image_ready) hydrateAdminImage(imgWrap, t, m, dec.cekKey, dec.isV2);
      }

      if (dec.ok && dec.text) {
        const p = document.createElement('p');
        p.className = 'chat-bubble-text';
        p.textContent = dec.text;
        bubble.appendChild(p);
      } else if (!dec.ok) {
        const p = document.createElement('p');
        p.className = 'chat-bubble-text';
        p.textContent = '🔑 هذه الرسالة أُرسلت قبل إنشاء مفتاحك. اطلب من صاحب المنصة الضغط على «مشاركة المحادثات القديمة» من تبويب المشرفين والأمان.';
        bubble.appendChild(p);
      }

      const foot = document.createElement('div');
      foot.className = 'chat-bubble-foot';
      if (isStudent) {
        foot.textContent = `${formatDateTimeAr(m.created_at)} · ${m.seen_at ? '✓✓ أظهرت للطالب إنك شفتها' : '🕶 مخفية عن الطالب (لم ترسل علامة المشاهدة)'}`;
      } else {
        foot.textContent = `${formatDateTimeAr(m.created_at)} · ${m.seen_at ? `✓✓ قرأها الطالب (${formatDateTimeAr(m.seen_at)})` : '• لم يقرأها الطالب بعد'}`;
      }
      bubble.appendChild(foot);
      modalEl.chatActiveStream.appendChild(bubble);
    }
    modalEl.chatActiveStream.scrollTop = modalEl.chatActiveStream.scrollHeight;

    if (Number(t.unread_for_admin || 0) > 0) {
      callRpc('admin_manage_chat_thread_v1', { p_token: activeOwnerToken, p_thread_id: t.id, p_action: 'mark_read' }, false)
        .then(() => { t.unread_for_admin = 0; })
        .catch(() => {});
    }
  }

  // =========================================================================
  // OWNER-ONLY SECURITY, MULTI-ADMIN, SAFETY FINGERPRINT & 1-SHOT LOCKOUT PANEL
  // =========================================================================
  async function fetchOwnerSecurityPanel() {
    if (!modalEl.panelSecurity || !activeOwnerToken || !activeAdminProfile || activeAdminProfile.role !== 'owner') return;
    try {
      const res = await callRpc('owner_list_security_v1', { p_token: activeOwnerToken }, false);
      if (!res || res.authorized === false) { handleSessionExpired(); return; }
      if (!res.ok) return;
      latestSecurityData = res;
      await renderOwnerSecurityPanel(res);
    } catch (_) {}
  }

  async function renderOwnerSecurityPanel(sec) {
    if (!modalEl.panelSecurity) return;
    const C = adminCrypto();
    const admins = Array.isArray(sec.admins) ? sec.admins : [];
    const locks = Array.isArray(sec.locks) ? sec.locks : [];
    const logs = Array.isArray(sec.audit_logs) ? sec.audit_logs : [];
    let myFingerprint = 'لم تُفعّل بعد';
    if (C && activeAdminProfile && activeAdminProfile.public_key_jwk) {
      myFingerprint = await C.computeSafetyFingerprint(activeAdminProfile.public_key_jwk, activeAdminProfile.sign_public_key_jwk);
    }

    modalEl.panelSecurity.innerHTML = `
      <div class="owner-section-box">
        <div class="owner-sec-head-row">
          <h4>🔑 بصمة الأمان العامة وصيانة التخزين المشفّر</h4>
          <div class="owner-mini-pills">
            <button id="secCopyFpBtn" class="btn-sm btn-outline" type="button">📋 نسخ البصمة للدفعة</button>
            <button id="secSweepOrphansBtn" class="btn-sm btn-outline" type="button">🧹 تنظيف الصور المهملة</button>
          </div>
        </div>
        <div class="e2ee-fingerprint-chip" dir="ltr">${escapeHtml(myFingerprint)}</div>
        <p class="owner-row-meta" style="margin-top:6px;">ثبّت هذه البصمة في جروب الدفعة ليتمكن أي طالب من التحقق أن مفتاح التشفير لم يتم التلاعب به.</p>
        <div id="secSweepStatus" class="hidden"></div>
      </div>

      <div class="owner-section-box">
        <div class="owner-sec-head-row">
          <h4>👥 إدارة المشرفين (حسابات منفصلة بصلاحيات كاملة)</h4>
          <button id="secRewrapBtn" class="btn-sm btn-outline" type="button">🔑 مشاركة المحادثات القديمة مع المشرفين الجدد</button>
        </div>
        <div id="secRewrapStatus" class="hidden"></div>
        <form id="secAddAdminForm" class="sec-add-admin-form" autocomplete="off">
          <input id="secNewUser" type="text" pattern="[a-z0-9_.-]{3,32}" placeholder="اسم مستخدم إنجليزي (مثال: ahmed)" dir="ltr" required />
          <input id="secNewName" type="text" maxlength="60" placeholder="الاسم الظاهر (مثال: أحمد)" required />
          <select id="secNewRole">
            <option value="admin" selected>مشرف (كل التحليلات + الشات + الإشعارات)</option>
            <option value="owner">مالك شريك (كامل الصلاحيات والأمان)</option>
          </select>
          <input id="secNewPass" type="password" minlength="10" maxlength="128" placeholder="كلمة سر مؤقتة (10+ حروف)" dir="ltr" required />
          <button class="btn-sm btn-primary" type="submit">+ إضافة مشرف</button>
        </form>
        <div id="secAddAdminStatus" class="hidden"></div>
        <div class="owner-list" style="margin-top:12px;">
          ${admins.map((a) => `
            <div class="owner-fb-card">
              <div class="owner-fb-top">
                <div class="owner-fb-meta-left">
                  <span class="owner-live-chip ${a.role === 'owner' ? 'is-live' : ''}">${a.role === 'owner' ? '👑 مالك' : '🛡 مشرف'}</span>
                  <strong>${escapeHtml(a.display_name || a.username)}</strong>
                  <span class="owner-mini-tag" dir="ltr">@${escapeHtml(a.username)}</span>
                  <span class="owner-mini-tag">${a.has_e2ee_key ? '🔒 مفتاح E2EE جاهز' : '⏳ لم يفعّل التشفير'}</span>
                  ${a.is_active ? '' : '<span class="owner-live-chip chip-danger">موقوف</span>'}
                </div>
                <span class="owner-row-meta">${a.active_sessions || 0} جلسة نشطة · آخر دخول: ${a.last_login_at ? escapeHtml(formatDateTimeAr(a.last_login_at)) : 'لم يدخل بعد'}</span>
              </div>
              ${a.id !== sec.me_id ? `
                <div class="owner-fb-actions">
                  <button class="btn-sm btn-outline" type="button" data-adm-act="${a.is_active ? 'disable' : 'enable'}" data-adm-id="${a.id}">${a.is_active ? '⏸ إيقاف' : '▶ تفعيل'}</button>
                  <button class="btn-sm btn-outline" type="button" data-adm-act="revoke_sessions" data-adm-id="${a.id}">🔌 طرد الجلسات</button>
                  <button class="btn-sm btn-outline" type="button" data-adm-act="reset_password" data-adm-id="${a.id}">🔑 تصفير كلمة السر</button>
                  <button class="btn-sm btn-outline owner-fb-del" type="button" data-adm-act="delete" data-adm-id="${a.id}">🗑 حذف</button>
                </div>
              ` : '<span class="owner-row-meta">حسابك الحالي</span>'}
            </div>
          `).join('')}
        </div>
      </div>

      <div class="owner-section-box">
        <h4>🚫 الأجهزة والشبكات المقفولة (قفل المحاولة الواحدة)</h4>
        ${!locks.length ? '<div class="owner-empty">لا توجد أجهزة أو شبكات مقفولة حالياً.</div>' : `
          <div class="owner-list">
            ${locks.map((l) => `
              <div class="owner-fb-card is-blocked">
                <div class="owner-fb-top">
                  <div class="owner-fb-meta-left">
                    <span class="owner-live-chip chip-danger">🔒 مقفول (${escapeHtml(l.lock_kind === 'ip' ? 'IP' : 'جهاز')})</span>
                    <strong>حاول باسم: ${escapeHtml(l.attempted_username || 'فارغ')}</strong>
                    ${l.visitor_tag ? `<span class="owner-mini-tag">#${escapeHtml(l.visitor_tag)}</span>` : ''}
                    <span class="owner-mini-tag" dir="ltr">ip:${escapeHtml(l.ip_hash_short)}</span>
                  </div>
                  <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(l.locked_at))}</span>
                </div>
                <div class="owner-row-meta" dir="ltr" style="word-break:break-word;">${escapeHtml(l.user_agent || '')}</div>
                <div class="owner-fb-actions">
                  <button class="btn-sm btn-outline" type="button" data-unlock-key="${escapeHtml(l.lock_key)}">🔓 فك القفل</button>
                  ${l.visitor_id ? `<button class="btn-sm btn-outline owner-fb-del" type="button" data-toggle-block-visitor="${escapeHtml(l.visitor_id)}" data-block-state="1">🚫 حظر الزائر</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <div class="owner-section-box">
        <h4>📜 سجل الأمان والمحاولات (آخر 60 حدث)</h4>
        ${!logs.length ? '<div class="owner-empty">لا توجد أحداث أمنية مسجّلة بعد.</div>' : `
          <div class="owner-list" style="max-height:280px;overflow-y:auto;">
            ${logs.map((g) => `
              <div class="owner-row-item">
                <div>
                  <strong>${escapeHtml(g.event_type)}</strong>
                  <span class="owner-row-meta">${escapeHtml(g.actor_username || '—')} ${g.target_ref ? `→ ${escapeHtml(g.target_ref)}` : ''} ${g.visitor_tag ? `· #${escapeHtml(g.visitor_tag)}` : ''}</span>
                </div>
                <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(g.created_at))}</span>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <div class="owner-section-box">
        <h4>💻 إزاي تدي شخص ثقة صلاحية يرفع ويعدّل كود الموقع زيك؟</h4>
        <p class="owner-row-meta" style="line-height:1.9;">
          1. ادخل على GitHub → افتح مستودع المشروع → Settings → Collaborators → Add people وحط حساب زميلك.<br/>
          2. فعّل Branch Protection على فرع main علشان محدش يبوظ الموقع بالغلط بدون مراجعة.<br/>
          3. أضفه كمان هنا كمشرف بحساب مستقل — إياك تشارك كلمة سر GitHub أو مفاتيح Supabase الخاصة بك!
        </p>
      </div>
    `;

    const copyFpBtn = document.getElementById('secCopyFpBtn');
    if (copyFpBtn) {
      copyFpBtn.addEventListener('click', async () => {
        const st = document.getElementById('secSweepStatus');
        try {
          await navigator.clipboard.writeText(myFingerprint);
          if (st) { st.textContent = `✓ تم نسخ بصمة الأمان: ${myFingerprint}`; st.className = 'owner-pin-success'; }
        } catch (_) {}
      });
    }

    const sweepBtn = document.getElementById('secSweepOrphansBtn');
    if (sweepBtn && C) {
      sweepBtn.addEventListener('click', async () => {
        const st = document.getElementById('secSweepStatus');
        sweepBtn.disabled = true;
        try {
          const r = await C.cleanupOrphanMediaOwner({ supabaseUrl: baseUrl(), apiKey: apiKey(), adminToken: activeOwnerToken });
          if (st) { st.textContent = `✓ تم تنظيف التخزين المشفّر (حُذف ${r.deleted_blobs || 0} ملف مهمل).`; st.className = 'owner-pin-success'; }
        } catch (_) {
          if (st) { st.textContent = 'تعذر تنظيف الملفات المهملة.'; st.className = 'owner-pin-error'; }
        } finally {
          sweepBtn.disabled = false;
        }
      });
    }

    const addForm = document.getElementById('secAddAdminForm');
    if (addForm) {
      addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const st = document.getElementById('secAddAdminStatus');
        const u = (document.getElementById('secNewUser') || {}).value || '';
        const n = (document.getElementById('secNewName') || {}).value || '';
        const r = (document.getElementById('secNewRole') || {}).value || 'admin';
        const p = (document.getElementById('secNewPass') || {}).value || '';
        const res = await callRpc('owner_create_admin_v1', {
          p_token: activeOwnerToken, p_username: u, p_display_name: n, p_role: r, p_temp_password: p
        }, false);
        if (res && res.ok) {
          if (st) { st.textContent = `✓ تم إنشاء حساب @${u}. عند أول دخول سيُطلب منه تغيير كلمة السر وتفعيل التشفير P-384.`; st.className = 'owner-pin-success'; }
          addForm.reset();
          fetchOwnerSecurityPanel();
        } else if (st) {
          st.textContent = `تعذر الإنشاء: ${res && res.error ? res.error : 'ERROR'}`;
          st.className = 'owner-pin-error';
        }
      });
    }

    const rewrapBtn = document.getElementById('secRewrapBtn');
    if (rewrapBtn) {
      rewrapBtn.addEventListener('click', async () => {
        const st = document.getElementById('secRewrapStatus');
        if (!unlockedKeyHandles) {
          if (st) { st.textContent = 'افتح خزنة التشفير أولاً من تبويب «الشات المشفّر» علشان نقدر نفك المفاتيح في الذاكرة ونشاركها بأمان.'; st.className = 'owner-pin-error'; }
          return;
        }
        rewrapBtn.disabled = true;
        try {
          await fetchAdminChats();
          const targets = activeChatAdmins
            .filter((a) => a.id !== activeAdminProfile.id && a.public_key_jwk)
            .map((a) => ({ keyId: a.id, publicKeyJwk: a.public_key_jwk }));
          if (!targets.length) {
            if (st) { st.textContent = 'لا يوجد مشرفون آخرون فعّلوا مفاتيح التشفير بعد.'; st.className = 'owner-pin-error'; }
            return;
          }
          const msgUpdates = [];
          const nameUpdates = [];
          for (const t of activeChatThreads) {
            if (t.sender_name_enc && t.sender_name_enc.keys) {
              const addNameKeys = await C.rewrapWrappedKeysMap(t.sender_name_enc.keys, activeAdminProfile.id, unlockedKeyHandles, targets);
              if (addNameKeys) nameUpdates.push({ thread_id: t.id, add_keys: addNameKeys });
            }
            for (const m of (t.messages || [])) {
              const addMsgKeys = await C.rewrapWrappedKeysMap(m.wrapped_keys, activeAdminProfile.id, unlockedKeyHandles, targets);
              if (addMsgKeys) msgUpdates.push({ message_id: m.id, add_keys: addMsgKeys });
            }
          }
          if (!msgUpdates.length && !nameUpdates.length) {
            if (st) { st.textContent = '✓ جميع الرسائل والأسماء مشتركة بالفعل مع كل المشرفين الجاهزين!'; st.className = 'owner-pin-success'; }
            return;
          }
          let totalUpdated = 0;
          for (let i = 0; i < Math.max(msgUpdates.length, 1); i += 100) {
            const chunk = msgUpdates.slice(i, i + 100);
            const nChunk = i === 0 ? nameUpdates : [];
            const r = await callRpc('admin_rewrap_message_keys_v1', {
              p_token: activeOwnerToken, p_updates: chunk, p_thread_name_updates: nChunk
            }, false);
            if (r && r.ok) totalUpdated += Number(r.updated || 0);
          }
          if (st) { st.textContent = `✓ تمت مشاركة مفاتيح ${totalUpdated} رسالة و ${nameUpdates.length} اسم طالب مع المشرفين الجدد بأمان!`; st.className = 'owner-pin-success'; }
        } catch (_) {
          if (st) { st.textContent = 'حدث خطأ أثناء مشاركة المفاتيح.'; st.className = 'owner-pin-error'; }
        } finally {
          rewrapBtn.disabled = false;
        }
      });
    }

    modalEl.panelSecurity.querySelectorAll('[data-adm-act]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const act = btn.dataset.admAct;
        const id = btn.dataset.admId;
        let newPw = null;
        if (act === 'delete' && !confirm('هل تريد حذف حساب المشرف نهائياً؟')) return;
        if (act === 'reset_password') {
          newPw = window.prompt('أدخل كلمة سر مؤقتة جديدة للمشرف (10 حروف على الأقل):');
          if (!newPw) return;
        }
        const r = await callRpc('owner_manage_admin_v1', {
          p_token: activeOwnerToken,
          p_admin_id: id,
          p_action: act,
          p_new_password: newPw
        }, false);
        if (r && r.ok) fetchOwnerSecurityPanel();
        else alert(`تعذر تنفيذ الإجراء: ${r && r.error ? r.error : 'ERROR'}`);
      });
    });

    modalEl.panelSecurity.querySelectorAll('[data-unlock-key]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const r = await callRpc('owner_unlock_login_v1', { p_token: activeOwnerToken, p_lock_key: btn.dataset.unlockKey }, false);
        if (r && r.ok) fetchOwnerSecurityPanel();
      });
    });
  }

  function handleSessionExpired() {
    destroyDashboardSession(false, false);
    if (modalEl.pinError) {
      modalEl.pinError.textContent = 'انتهت صلاحية الجلسة للحماية. أدخل الرقم السري مجدداً.';
      modalEl.pinError.classList.remove('hidden');
    }
    if (modalEl.pinInput) setTimeout(() => modalEl.pinInput.focus(), 40);
  }

  // =========================================================================
  // DEDICATED PLATFORM RATINGS TAB (5-Star Summary + Detailed Student Cards)
  // =========================================================================
  function renderStarsVisual(rating) {
    const n = Math.max(0, Math.min(5, Math.round(Number(rating || 0))));
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }

  function exportRatingsCsv() {
    if (!latestRatingsData || !Array.isArray(latestRatingsData.items)) return;
    const rows = [];
    const add = (...cols) => rows.push(cols.map(csvCell).join(','));
    add('تقرير تقييمات المنصة', `الفترة: ${latestRatingsData.range}`, `متوسط التقييم: ${latestRatingsData.avg_rating} / 5`, `الإجمالي: ${latestRatingsData.total_count}`);
    rows.push('');
    add('التاريخ', 'رمز المستخدم', 'التقييم (من 5)', 'التعليق', 'متصل الآن', 'الزيارات', 'أيام النشاط', 'إجمالي الدقائق', 'الأسئلة المحلولة', 'الدقة %', 'PDF عرض', 'ريكوردات', 'الجهاز', 'النظام', 'المتصفح', 'المصدر', 'الأبعاد', 'دقة الشاشة', 'المنطقة الزمنية', 'اللغة', 'المظهر', 'المادة عند التقييم', 'الرابط', 'الإصدار');
    latestRatingsData.items.forEach((r) =>
      add(
        r.created_at,
        `#${r.visitor_tag || ''}`,
        r.rating,
        r.comment || '',
        r.is_online_now ? 'نعم' : 'لا',
        r.total_visits,
        r.active_days,
        r.total_minutes,
        r.solved_questions,
        r.accuracy_pct,
        r.pdf_views,
        r.audio_plays,
        DEVICE_LABELS[r.device_type] || r.device_type,
        OS_LABELS[r.os_family] || r.os_family,
        BROWSER_LABELS[r.browser_family] || r.browser_family,
        REFERRER_LABELS[r.referrer_source] || r.referrer_source,
        r.viewport || '',
        r.screen_res || '',
        r.timezone || '',
        r.language || '',
        r.theme_pref === 'dark' ? 'ليلي' : 'نهاري',
        SUBJECT_LABELS[r.subject] || r.subject,
        r.page_route || '',
        r.app_version || ''
      )
    );
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`mnu-ratings-${latestRatingsData.range || 'all'}-${stamp}.csv`, '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8;');
  }

  function renderRatingsTab(rdata) {
    if (!modalEl.panelRatings) return;
    if (!rdata || rdata.ok !== true) {
      modalEl.panelRatings.innerHTML = '<div class="owner-section-box"><div class="owner-empty">جاري تحميل تقييمات المنصة...</div></div>';
      return;
    }

    const allItems = Array.isArray(rdata.items) ? rdata.items : [];
    const dist = Array.isArray(rdata.distribution) ? rdata.distribution : [];
    const isOwnerRole = Boolean(activeAdminProfile && activeAdminProfile.role === 'owner');
    const q = ratingSearchQuery.trim().toLowerCase();

    const filtered = allItems
      .filter((item) => {
        if (activeRatingFilter === 'commented') {
          if (!item.comment || !item.comment.trim()) return false;
        } else if (/^[1-5]$/.test(activeRatingFilter)) {
          if (Number(item.rating) !== Number(activeRatingFilter)) return false;
        }
        if (q) {
          const hay = [
            `#${item.visitor_tag || ''}`,
            item.visitor_id || '',
            item.comment || '',
            DEVICE_LABELS[item.device_type] || item.device_type || '',
            OS_LABELS[item.os_family] || item.os_family || '',
            BROWSER_LABELS[item.browser_family] || item.browser_family || '',
            REFERRER_LABELS[item.referrer_source] || item.referrer_source || '',
            SUBJECT_LABELS[item.subject] || item.subject || '',
            item.page_route || '',
            item.app_version || ''
          ].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (activeRatingSort === 'lowest') return (Number(a.rating) - Number(b.rating)) || (Number(b.id) - Number(a.id));
        if (activeRatingSort === 'highest') return (Number(b.rating) - Number(a.rating)) || (Number(b.id) - Number(a.id));
        return Number(b.id) - Number(a.id);
      });

    const avgNum = Number(rdata.avg_rating || 0);
    const distHtml = dist.map((d) => {
      const activeCls = activeRatingFilter === String(d.stars) ? ' is-active' : '';
      return `
        <button class="owner-rating-dist-row${activeCls}" type="button" data-rdist="${d.stars}">
          <span class="owner-rating-dist-label">${d.stars} ★</span>
          <span class="owner-rating-dist-track"><span class="owner-rating-dist-fill star-${d.stars}" style="width:${Math.max(d.count > 0 ? 3 : 0, Number(d.pct || 0))}%"></span></span>
          <span class="owner-rating-dist-meta">${d.count} (${d.pct}%)</span>
        </button>
      `;
    }).join('');

    const cardsHtml = !filtered.length
      ? `<div class="owner-empty">${allItems.length ? 'لا توجد تقييمات مطابقة للفلتر أو البحث الحالي.' : 'لم يقم أي طالب بالتقييم بعد في هذه الفترة.'}</div>`
      : filtered.map((item) => {
          const starsNum = Number(item.rating || 0);
          const starsCls = starsNum >= 4 ? 'is-high' : starsNum === 3 ? 'is-mid' : 'is-low';
          const devTxt = DEVICE_LABELS[item.device_type] || item.device_type || '—';
          const osTxt = OS_LABELS[item.os_family] || item.os_family || '—';
          const brTxt = BROWSER_LABELS[item.browser_family] || item.browser_family || '—';
          const refTxt = REFERRER_LABELS[item.referrer_source] || item.referrer_source || 'مباشر';
          const subjTxt = SUBJECT_LABELS[item.subject] || item.subject || 'الرئيسية';
          const themeTxt = item.theme_pref === 'dark' ? 'الوضع الليلي' : 'الوضع النهاري';
          const commentTrim = String(item.comment || '').trim();
          const hasComment = commentTrim.length > 0;

          return `
            <article class="owner-rating-card ${starsCls}">
              <div class="owner-rating-card-head">
                <div class="owner-rating-user">
                  <span class="owner-visitor-tag" dir="ltr">#${escapeHtml(item.visitor_tag || '')}</span>
                  ${item.is_online_now ? '<span class="owner-live-chip is-live"><span class="live-pulse-dot"></span> متصل الآن</span>' : ''}
                  ${item.is_blocked ? '<span class="owner-status-chip st-blocked">محظور</span>' : ''}
                  <span class="owner-rating-stars ${starsCls}" aria-label="${starsNum} من 5">
                    <span class="stars-glyphs">${renderStarsVisual(starsNum)}</span>
                    <strong>${starsNum} / 5</strong>
                  </span>
                </div>
                <div class="owner-rating-time">
                  <span>${escapeHtml(formatDateTimeAr(item.created_at))}</span>
                  <span class="owner-row-meta">· ${escapeHtml(formatAgoAr(item.seconds_ago))}</span>
                </div>
              </div>

              ${
                hasComment
                  ? `<div class="owner-rating-comment"><strong>💬 تعليق واقتراح الطالب:</strong><p>${escapeHtml(commentTrim)}</p></div>`
                  : `<div class="owner-rating-no-comment">قيّم بالنجوم فقط بدون تعليق إضافي.</div>`
              }

              <div class="owner-rating-meta-grid">
                <div class="owner-rating-meta-pill"><span>الجهاز والنظام</span><strong>${escapeHtml(devTxt)} · ${escapeHtml(osTxt)} · ${escapeHtml(brTxt)}</strong></div>
                <div class="owner-rating-meta-pill"><span>المصدر والمظهر</span><strong>${escapeHtml(refTxt)} · ${escapeHtml(themeTxt)}</strong></div>
                <div class="owner-rating-meta-pill"><span>الأبعاد والشاشة</span><strong dir="ltr">${escapeHtml(item.viewport || '—')}${item.screen_res && item.screen_res !== item.viewport ? ` / ${escapeHtml(item.screen_res)}` : ''}</strong></div>
                <div class="owner-rating-meta-pill"><span>المنطقة واللغة</span><strong dir="ltr">${escapeHtml(item.timezone || '—')}${item.language ? ` · ${escapeHtml(item.language)}` : ''}</strong></div>
                <div class="owner-rating-meta-pill"><span>المكان والإصدار</span><strong>${escapeHtml(subjTxt)}${item.app_version ? ` · v${escapeHtml(item.app_version)}` : ''}</strong></div>
                <div class="owner-rating-meta-pill"><span>نشاط الطالب بالمنصة</span><strong>${item.total_visits} زيارة · ${formatMinutesAr(item.total_minutes)} · ${item.active_days} أيام</strong></div>
                <div class="owner-rating-meta-pill"><span>المذاكرة والملفات</span><strong>${item.solved_questions} سؤال (${item.accuracy_pct}% دقة) · ${item.pdf_views} PDF · ${item.audio_plays} ريكورد</strong></div>
                <div class="owner-rating-meta-pill"><span>تواصل وأول ظهور</span><strong>${item.chat_count} شات مشفّر · ${item.first_seen ? escapeHtml(formatDateTimeAr(item.first_seen)) : 'أول زيارة'}</strong></div>
              </div>

              <div class="owner-rating-actions">
                <button class="btn-sm btn-outline" type="button" data-inspect-visitor="${escapeHtml(item.visitor_id)}">👤 فتح ملف الطالب بالكامل</button>
                ${isOwnerRole ? `<button class="btn-sm btn-outline owner-fb-del" type="button" data-del-rating-id="${item.id}">🗑 حذف التقييم</button>` : ''}
              </div>
            </article>
          `;
        }).join('');

    modalEl.panelRatings.innerHTML = `
      <div class="owner-kpi-grid">
        <div class="owner-kpi-card owner-kpi-accent">
          <div class="owner-kpi-label">متوسط التقييم العام</div>
          <div class="owner-kpi-val" dir="ltr">${avgNum.toFixed(2)} / 5</div>
          <div class="owner-kpi-sub"><span class="stars-glyphs">${renderStarsVisual(avgNum)}</span></div>
        </div>
        <div class="owner-kpi-card">
          <div class="owner-kpi-label">إجمالي التقييمات (الفترة)</div>
          <div class="owner-kpi-val">${rdata.total_count ?? 0}</div>
          <div class="owner-kpi-sub">الكل منذ البداية: ${rdata.all_time_count ?? 0}</div>
        </div>
        <div class="owner-kpi-card">
          <div class="owner-kpi-label">نسبة 5 نجوم</div>
          <div class="owner-kpi-val">${rdata.five_star_pct ?? 0}%</div>
          <div class="owner-kpi-sub">رضا ممتاز عن المنصة</div>
        </div>
        <div class="owner-kpi-card">
          <div class="owner-kpi-label">تقييمات بها تعليقات</div>
          <div class="owner-kpi-val">${rdata.with_comment_count ?? 0}</div>
          <div class="owner-kpi-sub">ملاحظات واقتراحات تطوير</div>
        </div>
        <div class="owner-kpi-card">
          <div class="owner-kpi-label">تقييمات منخفضة (1–2 ★)</div>
          <div class="owner-kpi-val">${rdata.low_rating_count ?? 0}</div>
          <div class="owner-kpi-sub">تحتاج مراجعة وتحسين</div>
        </div>
      </div>

      <div class="owner-section-box">
        <div class="owner-sec-head-row">
          <h4>توزيع التقييمات (اضغط على أي صف للفلترة)</h4>
          <div class="owner-mini-pills">
            <button id="ownerRatingsExportCsvBtn" class="btn-sm btn-outline" type="button">⬇ تصدير التقييمات CSV</button>
            <button id="ownerRatingsRefreshBtn" class="btn-sm btn-outline" type="button">↻ تحديث</button>
          </div>
        </div>
        <div class="owner-rating-dist-list">${distHtml}</div>
      </div>

      <div class="owner-section-box">
        <div class="owner-sec-head-row">
          <h4>تفاصيل كل طالب قيّم المنصة (${filtered.length} من ${allItems.length})</h4>
          <div id="ownerRatingsFilterGroup" class="owner-mini-pills">
            <button class="chip-btn ${activeRatingFilter === 'all' ? 'active' : ''}" data-rfilter="all" type="button">الكل</button>
            <button class="chip-btn ${activeRatingFilter === 'commented' ? 'active' : ''}" data-rfilter="commented" type="button">💬 بتعليق فقط (${rdata.with_comment_count ?? 0})</button>
            <button class="chip-btn ${activeRatingFilter === '5' ? 'active' : ''}" data-rfilter="5" type="button">5 ★</button>
            <button class="chip-btn ${activeRatingFilter === '4' ? 'active' : ''}" data-rfilter="4" type="button">4 ★</button>
            <button class="chip-btn ${activeRatingFilter === '3' ? 'active' : ''}" data-rfilter="3" type="button">3 ★</button>
            <button class="chip-btn ${activeRatingFilter === '2' ? 'active' : ''}" data-rfilter="2" type="button">2 ★</button>
            <button class="chip-btn ${activeRatingFilter === '1' ? 'active' : ''}" data-rfilter="1" type="button">1 ★</button>
          </div>
        </div>

        <div class="owner-visitors-toolbar">
          <input id="ownerRatingsSearchInput" class="owner-visitors-search" type="search" maxlength="80" placeholder="ابحث داخل التعليقات أو برمز المستخدم #... أو نوع الجهاز أو المادة..." value="${escapeHtml(ratingSearchQuery)}" />
          <div id="ownerRatingsSortGroup" class="owner-mini-pills">
            <button class="chip-btn ${activeRatingSort === 'newest' ? 'active' : ''}" data-rsort="newest" type="button">الأحدث</button>
            <button class="chip-btn ${activeRatingSort === 'lowest' ? 'active' : ''}" data-rsort="lowest" type="button">الأقل تقييماً</button>
            <button class="chip-btn ${activeRatingSort === 'highest' ? 'active' : ''}" data-rsort="highest" type="button">الأعلى تقييماً</button>
          </div>
        </div>

        <div class="owner-ratings-list">${cardsHtml}</div>
      </div>
    `;

    const refBtn = document.getElementById('ownerRatingsRefreshBtn');
    if (refBtn) refBtn.addEventListener('click', () => fetchOwnerRatings(false));

    const expBtn = document.getElementById('ownerRatingsExportCsvBtn');
    if (expBtn) expBtn.addEventListener('click', exportRatingsCsv);

    const fGroup = document.getElementById('ownerRatingsFilterGroup');
    if (fGroup) {
      fGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-rfilter]');
        if (!btn) return;
        activeRatingFilter = btn.dataset.rfilter;
        renderRatingsTab(latestRatingsData);
      });
    }

    modalEl.panelRatings.querySelectorAll('[data-rdist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.rdist;
        activeRatingFilter = activeRatingFilter === s ? 'all' : s;
        renderRatingsTab(latestRatingsData);
      });
    });

    const sGroup = document.getElementById('ownerRatingsSortGroup');
    if (sGroup) {
      sGroup.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-rsort]');
        if (!btn) return;
        activeRatingSort = btn.dataset.rsort;
        renderRatingsTab(latestRatingsData);
      });
    }

    const searchInp = document.getElementById('ownerRatingsSearchInput');
    if (searchInp) {
      searchInp.addEventListener('input', () => {
        ratingSearchQuery = searchInp.value || '';
        const pos = searchInp.selectionStart || ratingSearchQuery.length;
        renderRatingsTab(latestRatingsData);
        const nextInp = document.getElementById('ownerRatingsSearchInput');
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    modalEl.panelRatings.querySelectorAll('[data-inspect-visitor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.inspectVisitor) openVisitorDrawer(btn.dataset.inspectVisitor);
      });
    });

    modalEl.panelRatings.querySelectorAll('[data-del-rating-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.delRatingId);
        if (!id || !activeOwnerToken) return;
        if (!window.confirm('هل أنت متأكد من حذف هذا التقييم نهائياً؟')) return;
        btn.disabled = true;
        try {
          const res = await callRpc('owner_delete_rating_v1', { p_token: activeOwnerToken, p_id: id }, false);
          if (res && res.ok) {
            fetchOwnerRatings(false);
          } else if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
          } else {
            btn.disabled = false;
          }
        } catch (_) {
          btn.disabled = false;
        }
      });
    });
  }

  async function fetchOwnerRatings(silent) {
    if (!activeOwnerToken) return;
    const tokenSnap = activeOwnerToken;
    try {
      const res = await callRpc('get_owner_ratings_v1', { p_token: tokenSnap, p_range: activeRange }, false);
      if (activeOwnerToken !== tokenSnap) return;
      if (!res || res.authorized === false) {
        if (!silent) handleSessionExpired();
        return;
      }
      latestRatingsData = res;
      if (modalEl.tabRatingsPill) {
        modalEl.tabRatingsPill.textContent = String(res.all_time_count ?? res.total_count ?? 0);
      }
      if (activeTab === 'ratings' || !silent) {
        renderRatingsTab(res);
      }
    } catch (_) {
      if (!silent && modalEl.panelRatings && !latestRatingsData) {
        modalEl.panelRatings.innerHTML = '<div class="owner-section-box"><div class="owner-empty">تعذر تحميل التقييمات الآن. اضغط تحديث للمحاولة مرة أخرى.</div></div>';
      }
    }
  }

  // =========================================================================
  // DEDICATED EXAMS & GRADES TAB (/60 = 20 MCQ + 20 Problems + 20 Code)
  // =========================================================================
  function exportExamsCsv() {
    if (!latestExamsData || !Array.isArray(latestExamsData.items)) return;
    const rows = [];
    const add = (...cols) => rows.push(cols.map(csvCell).join(','));
    add(
      'تقرير نتائج الامتحانات الشاملة',
      `الفترة: ${latestExamsData.range || 'all'}`,
      `إجمالي المحاولات: ${latestExamsData.total_attempts || 0}`,
      `متوسط الدرجة: ${latestExamsData.avg_total || 0} / 60 (${latestExamsData.avg_pct || 0}%)`
    );
    rows.push('');
    add(
      'التاريخ', 'رمز الطالب', 'رقم المحاولة', 'المادة', 'الامتحان',
      'الدرجة الكلية', 'النهاية العظمى', 'النسبة %',
      'اختر (20)', 'مسائل (20)', 'كود أكمل (20)',
      'عدد المُجاب', 'إجمالي الفقرات', 'الوقت بالثواني', 'انتهى الوقت',
      'الجهاز', 'النظام', 'المتصفح', 'الإصدار'
    );
    latestExamsData.items.forEach((it) => {
      add(
        it.created_at,
        `#${it.visitor_tag || ''}`,
        it.attempt_no || 1,
        SUBJECT_LABELS[it.subject] || it.subject,
        it.exam_title || it.exam_id,
        it.total_score,
        it.max_score,
        it.pct,
        it.mcq_score,
        it.problems_score,
        it.code_score,
        it.answered_count,
        it.total_questions,
        it.duration_seconds,
        it.timed_out ? 'نعم' : 'لا',
        DEVICE_LABELS[it.device_type] || it.device_type,
        OS_LABELS[it.os_family] || it.os_family,
        BROWSER_LABELS[it.browser_family] || it.browser_family,
        it.app_version || ''
      );
    });
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(`mnu-exams-${latestExamsData.range || 'all'}-${stamp}.csv`, '\uFEFF' + rows.join('\n'), 'text/csv;charset=utf-8;');
  }

  function renderExamsTab(edata) {
    if (!modalEl.panelExams) return;
    if (!edata || edata.ok !== true) {
      modalEl.panelExams.innerHTML = '<div class="owner-section-box"><div class="owner-empty">جاري تحميل نتائج الامتحانات الشاملة...</div></div>';
      return;
    }

    const allItems = Array.isArray(edata.items) ? edata.items : [];
    const buckets = Array.isArray(edata.buckets) ? edata.buckets : [];
    const catalog = Array.isArray(edata.catalog) ? edata.catalog : [];
    const isOwnerRole = Boolean(activeAdminProfile && activeAdminProfile.role === 'owner');
    const q = examSearchQuery.trim().toLowerCase();

    const filtered = allItems
      .filter((it) => {
        const pct = Number(it.pct || 0);
        if (activeExamFilter === 'excellent' && pct < 85) return false;
        if (activeExamFilter === 'pass' && pct < 50) return false;
        if (activeExamFilter === 'fail' && pct >= 50) return false;
        if (activeExamFilter === 'timed_out' && !it.timed_out) return false;
        if (q) {
          const hay = [
            `#${it.visitor_tag || ''}`,
            it.visitor_id || '',
            it.exam_title || '',
            it.exam_id || '',
            SUBJECT_LABELS[it.subject] || it.subject || '',
            DEVICE_LABELS[it.device_type] || '',
            OS_LABELS[it.os_family] || '',
            BROWSER_LABELS[it.browser_family] || ''
          ].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (activeExamSort === 'highest') return (Number(b.total_score) - Number(a.total_score)) || (Number(b.id) - Number(a.id));
        if (activeExamSort === 'lowest') return (Number(a.total_score) - Number(b.total_score)) || (Number(b.id) - Number(a.id));
        if (activeExamSort === 'fastest') return (Number(a.duration_seconds) - Number(b.duration_seconds)) || (Number(b.total_score) - Number(a.total_score));
        return Number(b.id) - Number(a.id);
      });

    const totalAtt = Number(edata.total_attempts || 0);
    const bucketsHtml = buckets.map((b) => {
      const cnt = Number(b.count || 0);
      const pct = totalAtt > 0 ? Math.round((1000 * cnt) / totalAtt) / 10 : 0;
      return `
        <div class="owner-exam-bucket-row">
          <span class="owner-exam-bucket-lbl">${escapeHtml(b.label)}</span>
          <span class="owner-rating-dist-track"><span class="owner-exam-bucket-fill b-${escapeHtml(b.key)}" style="width:${cnt > 0 ? Math.max(4, pct) : 0}%"></span></span>
          <span class="owner-rating-dist-meta">${cnt} (${pct}%)</span>
        </div>
      `;
    }).join('');

    const secBars = [
      { label: 'القسم 1: 40 اختر (من 20)', val: Number(edata.avg_mcq || 0), max: 20 },
      { label: 'القسم 2: المسائل (من 20)', val: Number(edata.avg_problems || 0), max: 20 },
      { label: 'القسم 3: الكود أكمل (من 20)', val: Number(edata.avg_code || 0), max: 20 }
    ].map((sb) => {
      const p = sb.max > 0 ? Math.min(100, Math.round((1000 * sb.val) / sb.max) / 10) : 0;
      return `
        <div class="owner-exam-sec-bar">
          <div class="owner-exam-sec-bar-head">
            <span>${escapeHtml(sb.label)}</span>
            <strong dir="ltr">${sb.val.toFixed(1)} / ${sb.max} (${p}%)</strong>
          </div>
          <div class="owner-rating-dist-track"><span class="owner-exam-sec-fill" style="width:${p}%"></span></div>
        </div>
      `;
    }).join('');

    const cardsHtml = !filtered.length
      ? '<div class="owner-empty">لا توجد محاولات امتحانات مطابقة للفلتر الحالي بعد.</div>'
      : filtered.map((it) => {
          const pct = Number(it.pct || 0);
          const gradeCls = pct >= 85 ? 'is-exc' : pct >= 50 ? 'is-pass' : 'is-fail';
          const det = it.details && typeof it.details === 'object' ? it.details : {};
          const dev = DEVICE_LABELS[it.device_type] || it.device_type || '—';
          const os = OS_LABELS[it.os_family] || it.os_family || '—';
          const br = BROWSER_LABELS[it.browser_family] || it.browser_family || '—';
          const mcqSub = det.mcq_total ? ` (${det.mcq_correct || 0}/${det.mcq_total})` : '';
          const probSub = det.prob_total ? ` (${det.prob_correct || 0}/${det.prob_total})` : '';
          const codeSub = det.code_total ? ` (${det.code_correct || 0}/${det.code_total})` : '';

          return `
            <article class="owner-exam-attempt-card ${gradeCls}">
              <div class="owner-exam-card-head">
                <div class="owner-exam-card-who">
                  <button class="owner-visitor-link-btn" type="button" data-open-visitor="${escapeHtml(it.visitor_id)}">
                    👤 طالب #${escapeHtml(it.visitor_tag || '')}
                  </button>
                  <span class="owner-mini-tag">محاولة #${it.attempt_no || 1}</span>
                  <span class="owner-mini-tag">${escapeHtml(SUBJECT_SHORT[it.subject] || it.subject)}</span>
                  ${it.is_online_now ? '<span class="owner-live-chip is-live">● متصل الآن</span>' : ''}
                  ${it.timed_out ? '<span class="owner-live-chip chip-danger">⏱ انتهى الوقت</span>' : ''}
                </div>
                <div class="owner-exam-card-score">
                  <strong class="owner-exam-total-badge ${gradeCls}" dir="ltr">${it.total_score} / ${it.max_score} (${pct}%)</strong>
                  <span class="owner-row-meta">${escapeHtml(formatAgoAr(it.seconds_ago))}</span>
                </div>
              </div>

              <div class="owner-exam-breakdown-row">
                <span class="owner-exam-sec-chip">اختر: <strong dir="ltr">${it.mcq_score}/${it.mcq_max}</strong>${escapeHtml(mcqSub)}</span>
                <span class="owner-exam-sec-chip">مسائل: <strong dir="ltr">${it.problems_score}/${it.problems_max}</strong>${escapeHtml(probSub)}</span>
                <span class="owner-exam-sec-chip">كود أكمل: <strong dir="ltr">${it.code_score}/${it.code_max}</strong>${escapeHtml(codeSub)}</span>
                <span class="owner-exam-sec-chip">⏱ المدة: <strong>${escapeHtml(formatDurationSecAr(it.duration_seconds))}</strong></span>
                <span class="owner-exam-sec-chip">المُجاب: <strong dir="ltr">${it.answered_count}/${it.total_questions}</strong></span>
              </div>

              <div class="owner-exam-card-foot">
                <span class="owner-row-meta">${escapeHtml(dev)} · ${escapeHtml(os)} · ${escapeHtml(br)} · ${escapeHtml(formatDateTimeAr(it.created_at))}</span>
                <div class="owner-exam-card-actions">
                  <button class="btn-sm btn-outline" type="button" data-open-visitor="${escapeHtml(it.visitor_id)}">👤 ملف الطالب</button>
                  ${isOwnerRole ? `<button class="btn-sm btn-outline owner-fb-del" type="button" data-delete-exam-attempt="${it.id}">🗑 حذف</button>` : ''}
                </div>
              </div>
            </article>
          `;
        }).join('');

    modalEl.panelExams.innerHTML = `
      <div class="owner-kpi-grid owner-kpi-grid-4">
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">إجمالي محاولات الامتحان</span>
          <strong class="owner-kpi-val">${totalAtt}</strong>
          <span class="owner-kpi-sub">${edata.unique_students || 0} طالب مختلف · الكلي ${edata.all_time_count || 0}</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">متوسط الدرجة (من 60)</span>
          <strong class="owner-kpi-val" dir="ltr">${Number(edata.avg_total || 0).toFixed(1)} / 60</strong>
          <span class="owner-kpi-sub">متوسط النسبة ${Number(edata.avg_pct || 0).toFixed(1)}%</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">أعلى وأقل درجة</span>
          <strong class="owner-kpi-val" dir="ltr">${Number(edata.max_total || 0)} / ${Number(edata.min_total || 0)}</strong>
          <span class="owner-kpi-sub">امتياز (≥85%): ${edata.excellent_count || 0} محاولة</span>
        </div>
        <div class="owner-kpi-card">
          <span class="owner-kpi-label">نسبة النجاح ومتوسط الوقت</span>
          <strong class="owner-kpi-val">${Number(edata.pass_rate_pct || 0).toFixed(0)}%</strong>
          <span class="owner-kpi-sub">${edata.pass_count || 0} ناجح · ⏱ ${escapeHtml(formatDurationSecAr(edata.avg_duration_seconds || 0))}</span>
        </div>
      </div>

      <div class="owner-two-col">
        <div class="owner-section-box">
          <h4>متوسط درجات الأقسام الثلاثة (20 + 20 + 20)</h4>
          <div class="owner-exam-sec-bars">${secBars}</div>
        </div>
        <div class="owner-section-box">
          <h4>توزيع التقديرات</h4>
          <div class="owner-exam-buckets">${bucketsHtml}</div>
        </div>
      </div>

      <div class="owner-section-box">
        <div class="owner-sec-head-row">
          <h4>سجل درجات الطلاب التفصيلي (${filtered.length} من ${allItems.length})</h4>
          <div class="owner-mini-pills">
            ${catalog.length > 1 ? `
              <select id="ownerExamCatalogSelect" class="owner-exam-select" aria-label="اختر الامتحان">
                <option value="all">كل الامتحانات</option>
                ${catalog.map((c) => `<option value="${escapeHtml(c.exam_id)}"${activeExamIdFilter === c.exam_id ? ' selected' : ''}>${escapeHtml(c.exam_title || c.exam_id)} (${c.attempts})</option>`).join('')}
              </select>
            ` : ''}
            <button id="ownerExportExamsCsvBtn" class="btn-sm btn-outline" type="button">⬇ تصدير الدرجات CSV</button>
          </div>
        </div>

        <div class="owner-visitors-toolbar">
          <input id="ownerExamsSearchInput" class="owner-visitors-search" type="search" maxlength="60" placeholder="ابحث برمز الطالب #... أو المادة أو الجهاز..." value="${escapeHtml(examSearchQuery)}" />
          <div id="ownerExamsFilterGroup" class="owner-mini-pills">
            <button class="chip-btn${activeExamFilter === 'all' ? ' active' : ''}" data-efilter="all" type="button">الكل</button>
            <button class="chip-btn${activeExamFilter === 'excellent' ? ' active' : ''}" data-efilter="excellent" type="button">امتياز ≥85%</button>
            <button class="chip-btn${activeExamFilter === 'pass' ? ' active' : ''}" data-efilter="pass" type="button">ناجح ≥50%</button>
            <button class="chip-btn${activeExamFilter === 'fail' ? ' active' : ''}" data-efilter="fail" type="button">أقل من 50%</button>
            <button class="chip-btn${activeExamFilter === 'timed_out' ? ' active' : ''}" data-efilter="timed_out" type="button">انتهى الوقت</button>
          </div>
          <div id="ownerExamsSortGroup" class="owner-mini-pills">
            <button class="chip-btn${activeExamSort === 'newest' ? ' active' : ''}" data-esort="newest" type="button">الأحدث</button>
            <button class="chip-btn${activeExamSort === 'highest' ? ' active' : ''}" data-esort="highest" type="button">الأعلى درجة</button>
            <button class="chip-btn${activeExamSort === 'lowest' ? ' active' : ''}" data-esort="lowest" type="button">الأقل درجة</button>
            <button class="chip-btn${activeExamSort === 'fastest' ? ' active' : ''}" data-esort="fastest" type="button">الأسرع</button>
          </div>
        </div>

        <div class="owner-exams-list">${cardsHtml}</div>
      </div>
    `;

    const exportBtn = document.getElementById('ownerExportExamsCsvBtn');
    if (exportBtn) exportBtn.addEventListener('click', exportExamsCsv);

    const catSel = document.getElementById('ownerExamCatalogSelect');
    if (catSel) {
      catSel.addEventListener('change', () => {
        activeExamIdFilter = catSel.value || 'all';
        fetchOwnerExams(false);
      });
    }

    const searchInp = document.getElementById('ownerExamsSearchInput');
    if (searchInp) {
      searchInp.addEventListener('input', () => {
        examSearchQuery = searchInp.value || '';
        renderExamsTab(latestExamsData);
        const refocus = document.getElementById('ownerExamsSearchInput');
        if (refocus) {
          refocus.focus();
          refocus.setSelectionRange(refocus.value.length, refocus.value.length);
        }
      });
    }

    modalEl.panelExams.querySelectorAll('[data-efilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExamFilter = btn.dataset.efilter || 'all';
        renderExamsTab(latestExamsData);
      });
    });

    modalEl.panelExams.querySelectorAll('[data-esort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExamSort = btn.dataset.esort || 'newest';
        renderExamsTab(latestExamsData);
      });
    });

    modalEl.panelExams.querySelectorAll('[data-open-visitor]').forEach((btn) => {
      btn.addEventListener('click', () => openVisitorProfile(btn.dataset.openVisitor));
    });

    modalEl.panelExams.querySelectorAll('[data-delete-exam-attempt]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.deleteExamAttempt);
        if (!id || !activeOwnerToken) return;
        if (!window.confirm('هل تريد حذف هذه المحاولة من سجل الامتحانات نهائياً؟')) return;
        btn.disabled = true;
        try {
          const res = await callRpc('owner_delete_exam_attempt_v1', { p_token: activeOwnerToken, p_id: id }, false);
          if (res && res.ok) {
            fetchOwnerExams(false);
          } else if (res && res.error === 'SESSION_EXPIRED') {
            handleSessionExpired();
          } else {
            btn.disabled = false;
          }
        } catch (_) {
          btn.disabled = false;
        }
      });
    });
  }

  async function fetchOwnerExams(silent) {
    if (!activeOwnerToken) return;
    const tokenSnap = activeOwnerToken;
    try {
      const res = await callRpc('get_owner_exams_v1', {
        p_token: tokenSnap,
        p_range: activeRange,
        p_exam_id: activeExamIdFilter || 'all'
      }, false);
      if (activeOwnerToken !== tokenSnap) return;
      if (!res || res.authorized === false) {
        if (!silent) handleSessionExpired();
        return;
      }
      latestExamsData = res;
      if (modalEl.tabExamsPill) {
        modalEl.tabExamsPill.textContent = String(res.all_time_count ?? res.total_attempts ?? 0);
      }
      if (activeTab === 'exams' || !silent) {
        renderExamsTab(res);
      }
    } catch (_) {
      if (!silent && modalEl.panelExams && !latestExamsData) {
        modalEl.panelExams.innerHTML = '<div class="owner-section-box"><div class="owner-empty">تعذر تحميل نتائج الامتحانات الآن. اضغط تحديث للمحاولة مرة أخرى.</div></div>';
      }
    }
  }

  async function fetchAnalyticsWithToken(token, silent = false, fromAutoRefresh = false) {
    const seq = ++fetchSeq;
    try {
      const data = await callRpc('get_owner_analytics_v3', { p_token: token, p_range: activeRange }, false);
      if (seq !== fetchSeq || activeOwnerToken !== token) return false;
      if (!data || data.authorized === false) {
        handleSessionExpired();
        return false;
      }
      mountDashboardShell();
      modalEl.setupNotice.classList.add('hidden');
      modalEl.lockView.classList.add('hidden');
      modalEl.dashView.classList.remove('hidden');
      if (modalEl.title) modalEl.title.textContent = 'تحليلات الدفعة والنشاط اللحظي';
      setFullscreenMode(true);
      switchOwnerTab(activeTab);
      if (modalEl.ignoreSelfChk) modalEl.ignoreSelfChk.checked = isOwnerIgnored();
      const alertEl = document.getElementById('ownerMustChangePwAlert');
      if (alertEl) alertEl.classList.toggle('hidden', !(activeAdminProfile && activeAdminProfile.must_change_password));
      renderDashboardData(data, fromAutoRefresh);
      fetchOwnerExams(fromAutoRefresh);
      fetchOwnerRatings(fromAutoRefresh);
      fetchOwnerAnnouncements();
      fetchAdminChats();
      return true;
    } catch (_) {
      if (!silent && seq === fetchSeq && modalEl.pinError && !activeOwnerToken) {
        modalEl.pinError.textContent = 'تعذر الاتصال بخادم الإحصائيات الآن. تأكد من الاتصال بالإنترنت.';
        modalEl.pinError.classList.remove('hidden');
      }
      return false;
    }
  }

  function isEmbeddedFrame() {
    try { return window.top !== window.self; } catch (_) { return true; }
  }

  async function loginAndOpenDashboard(username, password) {
    if (isEmbeddedFrame()) return;
    if (modalEl.pinError) {
      modalEl.pinError.classList.add('hidden');
      modalEl.pinError.textContent = '';
    }
    if (modalEl.pinSubmitBtn) {
      modalEl.pinSubmitBtn.disabled = true;
      modalEl.pinSubmitBtn.textContent = 'جاري التحقق...';
    }
    try {
      const loginRes = await callRpc('admin_login_v1', {
        p_username: username,
        p_password: password,
        p_visitor_id: visitorId || ''
      }, false);
      if (!loginRes || loginRes.authorized !== true || !loginRes.token) {
        if (modalEl.pinError) {
          if (loginRes && loginRes.error === 'LOCKED_ONE_SHOT') {
            modalEl.pinError.textContent = '🔒 تم قفل الدخول لهذا الجهاز والشبكة فوراً من الخادم بسبب محاولة خاطئة. راجع صاحب المنصة لفك القفل.';
          } else {
            modalEl.pinError.textContent = 'بيانات الدخول غير صحيحة.';
          }
          modalEl.pinError.classList.remove('hidden');
        }
        destroyDashboardSession(false, false);
        return;
      }

      if (modalEl.pinInput) modalEl.pinInput.value = '';
      activeOwnerToken = loginRes.token;
      activeAdminProfile = loginRes.admin || { id: 'owner', username, role: 'owner', has_e2ee_key: false, crypto_version: 1 };
      unlockedKeyHandles = null;
      const loaded = await fetchAnalyticsWithToken(activeOwnerToken, false);
      if (loaded) {
        stopAutoRefresh();
        refreshTimer = setInterval(() => {
          if (activeOwnerToken && modalEl.backdrop && !modalEl.backdrop.classList.contains('hidden')) {
            fetchAnalyticsWithToken(activeOwnerToken, true, true);
          }
        }, DASHBOARD_REFRESH_MS);
        adminChatPollTimer = setInterval(() => {
          if (
            activeOwnerToken &&
            unlockedKeyHandles &&
            modalEl.backdrop &&
            !modalEl.backdrop.classList.contains('hidden') &&
            modalEl.panelInbox &&
            !modalEl.panelInbox.classList.contains('hidden')
          ) {
            fetchAdminChats();
          }
        }, 4000);
      }
    } catch (err) {
      const msg = String(err && err.message ? err.message : '');
      if (msg === 'NOT_CONFIGURED') {
        destroyDashboardSession(false, false);
        modalEl.setupNotice.classList.remove('hidden');
        modalEl.lockView.classList.add('hidden');
        return;
      }
      if (modalEl.pinError) {
        modalEl.pinError.textContent = 'تعذر الاتصال بخادم الإحصائيات الآن. تأكد من الاتصال بالإنترنت.';
        modalEl.pinError.classList.remove('hidden');
      }
    } finally {
      if (modalEl.pinSubmitBtn) {
        modalEl.pinSubmitBtn.disabled = false;
        modalEl.pinSubmitBtn.textContent = 'دخول آمن 🔓';
      }
    }
  }

  function openOwnerModal(fromHashChange) {
    if (isEmbeddedFrame()) return;
    if (!modalEl.backdrop) return;
    if (fbEl.backdrop && !fbEl.backdrop.classList.contains('hidden')) {
      fbEl.backdrop.classList.add('hidden');
    }
    const hadHash = window.location.hash === '#owner-stats';
    // ALWAYS require fresh password authentication — never expose stale dashboard DOM!
    destroyDashboardSession(true, false);
    modalEl.backdrop.classList.remove('hidden');
    if (modalEl.pinError) {
      modalEl.pinError.classList.add('hidden');
      modalEl.pinError.textContent = '';
    }

    const cleanUrl = window.location.pathname + window.location.search;
    const base = getBaseHistorySnapshot();
    const overlayState = { ...base, mnuOverlay: 'owner' };
    try {
      const currOverlay = window.history.state && window.history.state.mnuOverlay;
      if (hadHash) {
        if (fromHashChange === true) {
          window.history.replaceState(overlayState, '', cleanUrl);
        } else {
          window.history.replaceState(base, '', cleanUrl);
          window.history.pushState(overlayState, '', cleanUrl);
        }
      } else if (currOverlay === 'feedback' || currOverlay === 'sidebar') {
        window.history.replaceState(overlayState, '', cleanUrl);
      } else if (currOverlay !== 'owner') {
        window.history.pushState(overlayState, '', cleanUrl);
      }
    } catch (_) {}

    if (!isConfigured()) {
      modalEl.setupNotice.classList.remove('hidden');
      modalEl.lockView.classList.add('hidden');
      return;
    }

    modalEl.setupNotice.classList.add('hidden');
    modalEl.lockView.classList.remove('hidden');
    if (modalEl.pinInput) {
      modalEl.pinInput.value = '';
      setTimeout(() => modalEl.pinInput.focus(), 50);
    }
  }


  async function fetchOwnerAnnouncements() {
    if (!activeOwnerToken || !modalEl.annList) return;
    try {
      const res = await callRpc('get_owner_announcements_v1', { p_token: activeOwnerToken }, false);
      if (!res || res.authorized === false) return;
      const items = Array.isArray(res.items) ? res.items : [];
      if (!items.length) {
        modalEl.annList.innerHTML = '<div class="owner-empty">لم تنشر أي إشعار للدفعة بعد. اكتب أول إشعار بالأعلى واضغط نشر ليظهر فوراً لكل طالب يفتح الموقع.</div>';
        return;
      }
      modalEl.annList.innerHTML = items
        .map((a) => {
          const styleLbl = a.display_style === 'banner' ? 'شريط علوي' : 'نافذة بارزة';
          return `
            <div class="owner-ann-card ${a.is_active ? 'is-active' : ''}">
              <div class="owner-fb-top">
                <div class="owner-fb-meta-left">
                  <span class="owner-live-chip ${a.is_active ? 'is-live' : ''}">${a.is_active ? '● نشط الآن' : 'متوقف'}</span>
                  <span class="owner-mini-tag">${styleLbl}</span>
                  <strong>${escapeHtml(a.title)}</strong>
                </div>
                <span class="owner-live-chip">👁 شاهده ${a.seen_count ?? 0} طالب</span>
              </div>
              <p class="owner-fb-msg">${escapeHtml(a.message)}</p>
              <div class="owner-fb-foot">
                <span class="owner-row-meta">${escapeHtml(formatDateTimeAr(a.created_at))}${a.action_label ? ` · زر: ${escapeHtml(a.action_label)}` : ''}</span>
                <div class="owner-fb-actions">
                  ${
                    a.is_active
                      ? `<button class="btn-sm btn-outline" data-ann-act="deactivate" data-ann-id="${a.id}" type="button">⏸ إيقاف</button>`
                      : `<button class="btn-sm btn-outline" data-ann-act="activate" data-ann-id="${a.id}" type="button">▶ إعادة تفعيل</button>`
                  }
                  <button class="btn-sm btn-outline owner-fb-del" data-ann-act="delete" data-ann-id="${a.id}" type="button">🗑 حذف</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    } catch (_) {}
  }

  // Always revoke active server-side session token if user closes tab / navigates away
  window.addEventListener('pagehide', () => destroyDashboardSession(true, true));

  // Event bindings for Protected Admin Lock Modal
  if (modalEl.closeBtn) modalEl.closeBtn.addEventListener('click', () => closeOwnerModal(false));
  if (modalEl.backdrop) {
    modalEl.backdrop.addEventListener('click', (e) => {
      if (e.target === modalEl.backdrop) closeOwnerModal(false);
    });
  }
  if (modalEl.pinForm) {
    modalEl.pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = (modalEl.userInput ? modalEl.userInput.value : '').trim() || 'owner';
      const pin = (modalEl.pinInput ? modalEl.pinInput.value : '');
      if (!pin) {
        modalEl.pinError.textContent = 'من فضلك أدخل اسم المستخدم وكلمة السر أولاً.';
        modalEl.pinError.classList.remove('hidden');
        return;
      }
      loginAndOpenDashboard(user, pin);
    });
  }


  window.__MNU_OWNER_DASHBOARD__ = {
    openOwnerModal,
    closeOwnerModal,
    isOpen: () => Boolean(modalEl.backdrop && !modalEl.backdrop.classList.contains('hidden')),
    handleEscape: () => {
      if (modalEl.visitorDrawerBackdrop && !modalEl.visitorDrawerBackdrop.classList.contains('hidden')) {
        closeVisitorDrawer();
        return true;
      }
      if (modalEl.backdrop && !modalEl.backdrop.classList.contains('hidden')) {
        closeOwnerModal(false);
        return true;
      }
      return false;
    }
  };
})();
