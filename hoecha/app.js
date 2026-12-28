/* 회차지기 App: 화면, 모달, 인쇄 문서, 이벤트 */
(function () {
  'use strict';

  var HC = window.HoechaCore;
  var CFG = window.HOECHA_CONFIG || { payUrl: '#', priceKRW: 39000, priceUSD: 29, version: '1.0.0' };
  var LS_KEY = 'hoecha.state.v1';

  /* ---------- 아이콘 ---------- */
  var IC = {
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    print: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9V4h10v5M7 18H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 19.5h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M7.5 9L12 4.5 16.5 9M5 19.5h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.2-2.8 7.6-7 9.5-4.2-1.9-7-5.3-7-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="11" height="12" rx="2"/><path d="M5 16V6a2 2 0 0 1 2-2h9"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14 7l3 3"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14M9 7V4.5h6V7M7 7l1 13h8l1-13"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6L9 12l5.5 6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 6L15 12l-5.5 6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.3"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M3.5 10h17M15.5 14.2h2"/></svg>',
    crown: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18h16M4 8l4 4 4-6 4 6 4-4v8H4z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>'
  };

  /* ---------- 상태 ---------- */
  var state;
  var ui = {
    route: 'home',
    openMemberId: null, deepPass: null,
    memberFilter: 'all', memberQuery: '',
    passFilter: 'all',
    attDate: HC.today(), attQuery: '', attSel: null, attStatus: 'present', attMonth: HC.monthOf(HC.today()),
    refundPass: null, refundReason: 'member', refundStarted: null, refundUsed: null, refundDays: null,
    reportKind: 'monthly', reportMonth: HC.monthOf(HC.today()), reportMember: null,
    scrollY: 0
  };

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return null;
      return HC.normalize(JSON.parse(raw));
    } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch (e) { toast('브라우저 저장 공간이 가득 찼어요. JSON 백업 후 정리해 주세요.', true); }
  }
  function isPro() {
    return !!(state.license && state.license.key && HC.verifyLicense(state.license.key).ok);
  }
  function today() { return HC.today(); }
  function ctx() { return { today: today(), settings: state.settings, sessions: state.sessions, payments: state.payments }; }
  function ownCount(plural) {
    var arr = state[plural] || [], n = 0;
    for (var i = 0; i < arr.length; i++) if (!arr[i].sample) n++;
    return n;
  }
  function memberById(id) { for (var i = 0; i < state.members.length; i++) if (state.members[i].id === id) return state.members[i]; return null; }
  function passById(id) { for (var i = 0; i < state.passes.length; i++) if (state.passes[i].id === id) return state.passes[i]; return null; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br/>'); }
  function initials(name) { return String(name || '?').trim().slice(0, 1) || '?'; }
  function avatarCls(memberId) {
    var idx = 0; for (var i = 0; i < state.members.length; i++) if (state.members[i].id === memberId) { idx = i; break; }
    return ['', 'alt1', 'alt2', 'alt3', 'alt4'][idx % 5];
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg, isErr) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast show' + (isErr ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 'toast' + (isErr ? ' err' : ''); }, 2600);
  }

  /* ---------- 공통 조각 ---------- */
  function statusPill(st) { return '<span class="pill ' + st + '">' + HC.statusLabel(st) + '</span>'; }
  function passBar(p, st) {
    var pct = 0, cls = '';
    if (p.kind === 'count') {
      var total = Math.max(1, p.totalCount || 1);
      pct = Math.round(Math.min(100, st.remaining / total * 100));
      if (st.status === 'expiring' || st.status === 'low') cls = 'warn';
      else if (st.status === 'expired') cls = 'danger';
      else if (st.status === 'used_up' || st.status === 'closed') cls = 'gray';
    } else {
      var totalD = Math.max(1, st.contractDays);
      var left = HC.clamp(st.daysLeft, 0, totalD);
      pct = Math.round(left / totalD * 100);
      if (st.status === 'expiring') cls = 'warn';
      else if (st.status === 'expired') cls = 'danger';
    }
    return '<span class="bar ' + cls + '" aria-hidden="true"><i style="width:' + pct + '%"></i></span>';
  }
  function passRemainText(p, st) {
    if (p.kind === 'count') return '잔여 <b>' + st.remaining + '</b>/' + (p.totalCount || 0) + '회';
    if (st.daysLeft >= 0) return '기간제 · <b>D-' + st.daysLeft + '</b> 남음';
    return '기간제 · <b>' + Math.abs(st.daysLeft) + '일 지남</b>';
  }
  function passSubMeta(p, st) {
    var arr = [];
    arr.push(passRemainText(p, st));
    if (st.status === 'expired' || st.status === 'closed') arr.push('만료일 <b>' + HC.fmtDate(st.expiry) + '</b>');
    else arr.push('만료 <b>' + HC.fmtDate(st.expiry) + '</b>' + (st.daysLeft >= 0 ? ' (D-' + st.daysLeft + ')' : ''));
    if (st.unpaid > 0) arr.push('<span class="pill danger">미수 ' + HC.won(st.unpaid) + '</span>');
    return arr.join('<span aria-hidden="true"> · </span>');
  }

  /* ---------- 페이지 메타 ---------- */
  var PAGE_META = {
    home: ['홈', '오늘 챙길 일과 이번 달 숫자'],
    members: ['회원', '회원별 수강권과 건강 메모를 한곳에'],
    passes: ['수강권', '잔여 회차·만료·미수금을 자동으로 셈'],
    attendance: ['출결', '누르면 회차가 빠지고 리포트가 바뀝니다'],
    refund: ['환불 계산', '공정위 요가·필라테스 표준약관 기준'],
    reports: ['리포트', 'A4 인쇄·PDF로 바로 저장'],
    data: ['백업·설정', '내보내기, 복원, 차감 규칙, 라이선스']
  };

  /* ---------- 크롬(사이드바·상단바) ---------- */
  function updateChrome() {
    var c = ctx();
    var open = 0, exp = 0;
    state.passes.forEach(function (p) { if (!p.closed) { var st = HC.passStat(p, c); if (st.open) open++; if (st.status === 'expiring') exp++; } });
    var sn = document.getElementById('sidebar-studio');
    if (sn) sn.textContent = state.studio.name || '내 스튜디오';
    var nm = document.getElementById('nav-members'); if (nm) nm.textContent = state.members.length ? state.members.length + '명' : '';
    var np = document.getElementById('nav-passes'); if (np) np.textContent = open ? open + '개' : '';
    var pro = isPro();
    var planCard = document.getElementById('plan-card');
    var planName = document.getElementById('plan-name');
    var planDesc = document.getElementById('plan-desc');
    if (pro) {
      if (planCard) planCard.classList.add('pro');
      if (planName) planName.textContent = 'Pro 라이선스';
      if (planDesc) planDesc.textContent = '평생 이용 · 모든 잠금 해제됨';
    } else {
      if (planCard) planCard.classList.remove('pro');
      if (planName) planName.textContent = '무료판';
      if (planDesc) planDesc.textContent = '회원 ' + ownCount('members') + '/3 · 수강권 ' + ownCount('passes') + '/3 · 출결 ' + ownCount('sessions') + '/20';
    }
    var lb = document.getElementById('license-btn');
    if (lb) {
      lb.className = 'license-btn' + (pro ? ' pro' : '');
      lb.textContent = pro ? 'PRO 활성화' : '무료판 · Pro 잠금 해제';
    }
    var tc = document.getElementById('today-chip');
    if (tc) tc.textContent = HC.fmtDate(today(), 'mdw');
    var active = ui.route;
    document.querySelectorAll('[data-route]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === active);
      if (a.classList.contains('nav-item')) a.setAttribute('aria-current', a.getAttribute('data-route') === active ? 'page' : 'false');
    });
  }

  var BASE_TITLE = '회차지기 | 1인 필라테스·PT 강사의 수강권·출결·환불·정산 장부';
  function setTitle() {
    var m = PAGE_META[ui.route] || PAGE_META.home;
    document.getElementById('pg-title').textContent = m[0];
    document.getElementById('pg-sub').textContent = m[1];
    document.title = ui.route === 'home' ? BASE_TITLE : (m[0] + ' · 회차지기 — 수강권·출결·환불·정산 로컬 장부');
  }

  /* =========================================================
   *  VIEWS
   * ========================================================= */

  /* ---------- 홈 ---------- */
  function viewHome() {
    var c = ctx();
    var ov = HC.overview(state, today());
    var prevYm = HC.prevMonth(ov.ym);
    var prev = HC.monthSummary(state, prevYm, today());
    var owner = state.studio.owner ? state.studio.owner + ' 대표님' : '원장님';
    var attnN = ov.attention.length + ov.dormant.length;
    var html = '';

    html += '<section class="hero"><div class="hero-main">' +
      '<div class="hero-kicker">오늘 · ' + HC.fmtDate(today(), 'mdw') + '</div>' +
      '<h2>' + esc(owner) + ', ' + (attnN ? '오늘 챙길 회원이 ' + attnN + '명 있어요.' : '오늘 급하게 챙길 회원은 없어요.') + '</h2>' +
      '<p>' + (attnN ? '만료 임박·잔여 적음·미수금·휴면을 한곳에 모았어요. 출석을 기록하면 회차와 리포트가 바로 바뀝니다.' : '출석을 기록하거나 수강권을 새로 발급해 보세요. 숫자는 이 브라우저 안에서만 계산됩니다.') + '</p>' +
      '</div><div class="hero-side"><a class="btn primary" href="#/attendance">' + IC.check + ' 출석 기록</a><a class="btn" href="#/reports">' + IC.print + ' 월 리포트</a></div></section>';

    /* 체크리스트 */
    var ck = state.meta.checklist || {};
    if (!ck.member || !ck.pass || !ck.session || !ck.report) {
      html += '<section class="card"><div class="card-head"><div><div class="card-title">' + IC.spark + ' 3분이면 장부가 완성돼요</div><div class="card-sub">위에서부터 차례대로 하면 오늘 정산이 끝납니다.</div></div></div><div class="checklist">' +
        [['member', '회원 등록', '#/members'], ['pass', '수강권 발급', '#/passes'], ['session', '오늘 출석 기록', '#/attendance'], ['report', '월 정산 리포트 인쇄', '#/reports']].map(function (it) {
          var done = !!ck[it[0]];
          return '<a class="check-item' + (done ? ' done' : '') + '" href="' + it[2] + '"><span class="ck">' + IC.check + '</span><span>' + it[1] + '</span></a>';
        }).join('') + '</div></section>';
    }

    /* KPI */
    var delta = '';
    if (prev.paymentsTotal > 0) {
      var d = Math.round((ov.monthlyPayments - prev.paymentsTotal) / prev.paymentsTotal * 100);
      delta = ' · 전월 대비 ' + (d >= 0 ? '+' : '') + d + '%';
    }
    html += '<section class="kpi-grid" aria-label="이번 달 요약">' +
      '<div class="kpi"><div class="kpi-label">이번 달 결제</div><div class="kpi-val">' + HC.num(ov.monthlyPayments) + '<small>원</small></div><div class="kpi-sub">전월 ' + HC.won(prev.paymentsTotal) + delta + '</div></div>' +
      '<div class="kpi blue"><div class="kpi-label">이번 달 차감 매출</div><div class="kpi-val">' + HC.num(ov.monthlyEarned) + '<small>원</small></div><div class="kpi-sub">차감 <b>' + ov.monthlyDeduct + '회</b> × 회당 단가</div></div>' +
      '<div class="kpi amber"><div class="kpi-label">선수금 (잔여 회차)</div><div class="kpi-val">' + HC.num(ov.liability) + '<small>원</small></div><div class="kpi-sub">이용 중 수강권 <b>' + ov.openPasses + '개</b> · 환불 시 위약금 별도</div></div>' +
      '<div class="kpi red"><div class="kpi-label">미수금</div><div class="kpi-val">' + HC.num(ov.unpaid) + '<small>원</small></div><div class="kpi-sub">' + (ov.unpaid ? '받지 못한 결제 금액' : '미수 없음') + '</div></div>' +
      '</section>';

    /* 챙길 회원 목록 */
    var items = '';
    var attn = ov.attention.slice().sort(function (a, b) {
      var r = { expiring: 0, low: 1, used_up: 2, expired: 3, unpaid: 4 };
      return (r[a.type] || 9) - (r[b.type] || 9);
    });
    attn.forEach(function (a) {
      var p = a.pass, st = a.stat, m = a.member, sub = '', ico = '';
      if (a.type === 'expiring') { ico = '임박'; sub = (p.kind === 'count' ? '만료 <b>D-' + st.daysLeft + '</b> · 잔여 <b>' + st.remaining + '/' + p.totalCount + '회</b>' : '만료 <b>D-' + st.daysLeft + '</b> · ' + HC.fmtDate(st.expiry) + '까지'); }
      else if (a.type === 'low') { ico = '적음'; sub = '잔여 <b>' + st.remaining + '회</b> · 만료 ' + HC.fmtDate(st.expiry); }
      else if (a.type === 'used_up') { ico = '소진'; sub = '잔여 0회 · 재등록 안내 대상'; }
      else if (a.type === 'expired') { ico = '만료'; sub = '기간 만료 · 잔여 <b>' + (st.remaining != null ? st.remaining + '회' : '–') + '</b> 남음'; }
      else if (a.type === 'unpaid') { ico = '미수'; sub = '<b>' + HC.won(st.unpaid) + '</b> 미수 · 결제 ' + HC.won(st.paid) + ' / ' + HC.won(p.price); }
      items += '<div class="attn-item" role="button" tabindex="0" data-act="open-member" data-id="' + esc(m.id) + '">' +
        '<div class="attn-ico ' + a.type + '">' + ico + '</div>' +
        '<div class="attn-main"><div class="attn-title">' + esc(m.name) + ' <span>' + esc(p.title) + '</span></div><div class="attn-sub">' + sub + '</div></div>' +
        (a.type === 'unpaid' ? '<button class="btn xs" type="button" data-act="pay-pass" data-id="' + esc(p.id) + '">결제 추가</button>' : '') +
        (a.type === 'expired' ? '<button class="btn xs" type="button" data-act="refund-pass" data-id="' + esc(p.id) + '">환불 계산</button>' : '') +
        '</div>';
    });
    ov.dormant.forEach(function (a) {
      items += '<div class="attn-item" role="button" tabindex="0" data-act="open-member" data-id="' + esc(a.member.id) + '">' +
        '<div class="attn-ico dormant">휴면</div>' +
        '<div class="attn-main"><div class="attn-title">' + esc(a.member.name) + ' <span>' + esc(a.pass.title) + '</span></div><div class="attn-sub">' + (a.gap >= 999 ? '출석 기록 없음' : '<b>' + a.gap + '일째</b> 출석이 없어요') + ' · 잔여 ' + (a.stat.remaining != null ? a.stat.remaining + '회' : 'D-' + a.stat.daysLeft) + '</div></div>' +
        '</div>';
    });
    var attnCard = '<section class="card" style="margin-top:16px"><div class="card-head"><div><div class="card-title">지금 챙길 회원 <span class="pill neutral">' + (attn.length + ov.dormant.length) + '명</span></div><div class="card-sub">누르면 회원 상세와 빠른 처리가 열립니다.</div></div></div>' +
      (items ? '<div class="attn-list" style="margin-top:8px">' + items + '</div>' : '') +
      (!items ? '<div class="empty"><div class="em-ico">' + IC.check + '</div><h3>챙길 회원이 없어요</h3><p>만료 임박·잔여 적음·미수금·휴면 회원이 생기면 여기에 모입니다.</p></div>' : '') +
      '</section>';

    /* 차트 */
    var maxV = 1;
    ov.months.forEach(function (m) { if (m.payments > maxV) maxV = m.payments; });
    var W = 360, H = 148, padB = 24, padT = 16, bw = 30, gap = (W - 20 - bw * 6) / 5;
    var bars = '';
    ov.months.forEach(function (m, i) {
      var h = Math.round((m.payments / maxV) * (H - padB - padT));
      if (m.payments > 0 && h < 3) h = 3;
      var x = 10 + i * (bw + gap);
      var y = H - padB - h;
      var isCur = i === ov.months.length - 1;
      bars += '<rect x="' + x + '" y="' + (H - padB - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="' + (isCur ? '#17604a' : '#c9dcd3') + '"/>';
      bars += '<text x="' + (x + bw / 2) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="9.5" fill="' + (isCur ? '#0e4133' : '#6c7b74') + '" font-weight="' + (isCur ? 700 : 500) + '">' + (m.payments ? Math.round(m.payments / 10000) + '만' : '0') + '</text>';
      bars += '<text x="' + (x + bw / 2) + '" y="' + (H - 7) + '" text-anchor="middle" font-size="10" fill="#6c7b74">' + Number(m.ym.split('-')[1]) + '월</text>';
    });
    var chartCard = '<section class="card"><div class="card-head"><div><div class="card-title">최근 6개월 결제</div><div class="card-sub">수강권 결제일 기준 · 단위 만 원</div></div></div>' +
      '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="최근 6개월 결제 금액 막대그래프">' + bars + '</svg></div></section>';

    /* 빠른 출석 */
    var openPasses = state.passes.filter(function (p) { var st = ov.statByPass[p.id]; return st && !p.closed && st.status !== 'used_up' && st.status !== 'expired'; });
    var qOpts = '<option value="">수강권을 고르세요</option>' + openPasses.map(function (p) {
      var m = memberById(p.memberId), st = ov.statByPass[p.id];
      if (!m) return '';
      return '<option value="' + esc(p.id) + '">' + esc(m.name) + ' · ' + esc(p.title) + ' · ' + (p.kind === 'count' ? '잔여 ' + st.remaining + '회' : 'D-' + st.daysLeft) + '</option>';
    }).join('');
    var quickCard = '<section class="card"><div class="card-head"><div><div class="card-title">빠른 출석</div><div class="card-sub">수업이 끝나면 여기서 한 번만 누르세요.</div></div></div>' +
      '<div class="quick-att">' +
      '<div class="field"><label for="q-pass">수강권</label><select id="q-pass">' + qOpts + '</select></div>' +
      '<div class="field"><label for="q-date">날짜</label><input id="q-date" type="date" value="' + today() + '" max="2099-12-31" /></div>' +
      '<div class="status-btns" style="grid-template-columns:repeat(4,minmax(0,1fr))">' +
      '<button class="st-btn" type="button" data-act="quick-att" data-st="present"><b>출석</b><small>1회 차감</small></button>' +
      '<button class="st-btn" type="button" data-act="quick-att" data-st="noshow"><b>노쇼</b><small>' + (state.settings.deductNoshow ? state.settings.deductNoshow + '회 차감' : '차감 없음') + '</small></button>' +
      '<button class="st-btn" type="button" data-act="quick-att" data-st="cancel_same"><b>당일취소</b><small>' + (state.settings.deductCancelSame ? state.settings.deductCancelSame + '회 차감' : '차감 없음') + '</small></button>' +
      '<button class="st-btn" type="button" data-act="quick-att" data-st="cancel_before"><b>사전취소</b><small>차감 없음</small></button>' +
      '</div></div></section>';

    html += '<div class="grid-2"><div class="stack" style="min-width:0">' + attnCard + '</div><div class="stack" style="min-width:0">' + chartCard + quickCard + '</div></div>';
    return html;
  }

  /* ---------- 회원 ---------- */
  function filteredMembers() {
    var c = ctx();
    var q = (ui.memberQuery || '').trim().toLowerCase();
    return state.members.filter(function (m) {
      if (ui.memberFilter !== 'all' && m.status !== ui.memberFilter) return false;
      if (!q) return true;
      var ps = state.passes.filter(function (p) { return p.memberId === m.id; }).map(function (p) { return p.title; }).join(' ');
      return (m.name + ' ' + m.phone + ' ' + m.memo + ' ' + ps).toLowerCase().indexOf(q) >= 0;
    });
  }

  function viewMembers() {
    var c = ctx();
    var counts = { all: state.members.length, active: 0, paused: 0, ended: 0 };
    state.members.forEach(function (m) { if (counts[m.status] != null) counts[m.status]++; });
    var list = filteredMembers();
    var html = '<section class="toolbar">' +
      '<div class="search">' + IC.search + '<input type="search" data-input="member-q" placeholder="이름·연락처·메모·수강권 검색" value="' + esc(ui.memberQuery) + '" aria-label="회원 검색" /></div>' +
      '<div class="chips">' + [['all', '전체'], ['active', '이용 중'], ['paused', '일시정지'], ['ended', '종료']].map(function (f) {
        return '<button class="chip' + (ui.memberFilter === f[0] ? ' active' : '') + '" type="button" data-act="filter-members" data-f="' + f[0] + '">' + f[1] + '<span class="c">' + counts[f[0]] + '</span></button>';
      }).join('') + '</div>' +
      '<button class="btn primary" type="button" data-act="add-member" style="margin-left:auto">' + IC.plus + ' 회원 추가</button></section>';

    if (!state.members.length) {
      html += '<section class="card"><div class="empty"><div class="em-ico">' + IC.shield + '</div><h3>첫 회원을 등록해 보세요</h3><p>회원 이름과 건강 메모는 이 브라우저에만 저장되고 서버로 보내지 않습니다. 샘플 자료로 먼저 둘러봐도 좋아요.</p><div class="btn-row"><button class="btn primary" type="button" data-act="add-member">' + IC.plus + ' 회원 추가</button><button class="btn" type="button" data-act="load-sample">샘플 자료 불러오기</button></div></div></section>';
      return html;
    }
    if (!list.length) {
      html += '<section class="card"><div class="empty"><div class="em-ico">' + IC.search + '</div><h3>찾는 회원이 없어요</h3><p>다른 검색어나 필터로 다시 찾아보세요.</p></div></section>';
      return html;
    }

    html += '<section class="mem-grid">' + list.map(function (m) {
      var mp = state.passes.filter(function (p) { return p.memberId === m.id; }).map(function (p) { return { p: p, st: HC.passStat(p, c) }; });
      var show = mp.filter(function (x) { return !x.p.closed; }).sort(function (a, b) { return (a.st.open ? 0 : 1) - (b.st.open ? 0 : 1); });
      var lines = show.slice(0, 3).map(function (x) {
        return '<div class="pass-line"><div class="pass-line-top"><b>' + esc(x.p.title) + '</b>' + statusPill(x.st.status) + '</div>' +
          '<div class="pass-line-sub">' + passBar(x.p, x.st) + '<span class="nowrap">' + (x.p.kind === 'count' ? x.st.remaining + '/' + x.p.totalCount + '회' : 'D-' + x.st.daysLeft) + '</span></div>' +
          (x.st.unpaid > 0 ? '<div class="pass-line-sub"><span class="pill danger">미수 ' + HC.won(x.st.unpaid) + '</span></div>' : '') + '</div>';
      }).join('');
      if (show.length > 3) lines += '<div class="tiny muted">외 ' + (show.length - 3) + '개 수강권</div>';
      var stLabel = { active: '이용 중', paused: '일시정지', ended: '종료' }[m.status] || m.status;
      return '<button class="mem-card" type="button" data-act="open-member" data-id="' + esc(m.id) + '">' +
        '<div class="mem-head"><span class="avatar ' + avatarCls(m.id) + '">' + esc(initials(m.name)) + '</span>' +
        '<span style="min-width:0;flex:1"><span class="mem-name">' + esc(m.name) + ' <span class="pill ' + (m.status === 'active' ? 'green' : m.status === 'ended' ? 'neutral' : 'warn') + '">' + stLabel + '</span></span>' +
        '<span class="mem-meta" style="display:block">' + esc(m.phone || '연락처 없음') + (mp.length ? ' · 수강권 ' + show.length + '개' : ' · 수강권 없음') + '</span></span></div>' +
        (m.memo ? '<span class="mem-memo">' + esc(m.memo) + '</span>' : '') +
        (lines || (mp.length ? '<span class="tiny muted">종료된 수강권 ' + mp.length + '개</span>' : '<span class="tiny muted">발급한 수강권이 없습니다.</span>')) +
        '</button>';
    }).join('') + '</section>';
    return html;
  }

  /* ---------- 수강권 ---------- */
  function passesWithStat() {
    var c = ctx();
    return state.passes.map(function (p) { return { p: p, st: HC.passStat(p, c), m: memberById(p.memberId) }; }).filter(function (x) { return !!x.m; });
  }
  function viewPasses() {
    var all = passesWithStat();
    var rank = { expiring: 0, low: 1, used_up: 2, expired: 3, active: 4, upcoming: 5, closed: 6 };
    all.sort(function (a, b) { return (rank[a.st.status] - rank[b.st.status]) || (a.m.name || '').localeCompare(b.m.name || '', 'ko'); });
    var counts = { all: all.length, open: 0, expiring: 0, ended: 0, closed: 0 };
    var liability = 0, unpaid = 0, newThisMonth = 0;
    all.forEach(function (x) {
      if (x.st.open) counts.open++;
      if (x.st.status === 'expiring') counts.expiring++;
      if (x.st.status === 'used_up' || x.st.status === 'expired') counts.ended++;
      if (x.p.closed) counts.closed++;
      if (!x.p.closed) { liability += x.st.liability; unpaid += x.st.unpaid; }
      if (HC.monthOf(x.p.createdAt || x.p.start) === HC.monthOf(today())) newThisMonth++;
    });
    var list = all.filter(function (x) {
      if (ui.passFilter === 'all') return true;
      if (ui.passFilter === 'open') return x.st.open;
      if (ui.passFilter === 'expiring') return x.st.status === 'expiring';
      if (ui.passFilter === 'ended') return x.st.status === 'used_up' || x.st.status === 'expired';
      if (ui.passFilter === 'closed') return x.p.closed;
      return true;
    });

    var html = '<section class="summary-strip">' +
      '<div class="sum-cell"><span>이용 중 수강권</span><b>' + counts.open + '개</b></div>' +
      '<div class="sum-cell"><span>선수금 (잔여 회차)</span><b>' + HC.won(liability) + '</b></div>' +
      '<div class="sum-cell"><span>미수금</span><b>' + HC.won(unpaid) + '</b></div>' +
      '<div class="sum-cell"><span>이번 달 신규 발급</span><b>' + newThisMonth + '건</b></div>' +
      '</section>';

    html += '<section class="toolbar"><div class="chips">' +
      [['all', '전체'], ['open', '이용 중'], ['expiring', '만료 임박'], ['ended', '소진·만료'], ['closed', '종료·환불']].map(function (f) {
        return '<button class="chip' + (ui.passFilter === f[0] ? ' active' : '') + '" type="button" data-act="filter-passes" data-f="' + f[0] + '">' + f[1] + (counts[f[0]] != null ? '<span class="c">' + counts[f[0]] + '</span>' : '') + '</button>';
      }).join('') + '</div>' +
      '<button class="btn primary" type="button" data-act="add-pass" style="margin-left:auto">' + IC.plus + ' 수강권 발급</button></section>';

    if (!list.length) {
      html += '<section class="card"><div class="empty"><div class="em-ico">' + IC.wallet + '</div><h3>' + (state.passes.length ? '이 조건에 맞는 수강권이 없어요' : '아직 발급한 수강권이 없어요') + '</h3><p>횟수제(10회·20회)와 기간제(3개월)를 모두 지원합니다. 결제금액과 시작일만 넣으면 잔여 회차·만료·미수금을 알아서 셉니다.</p><div class="btn-row"><button class="btn primary" type="button" data-act="add-pass">' + IC.plus + ' 수강권 발급</button></div></div></section>';
      return html;
    }

    html += '<div class="pass-list">' + list.map(function (x) {
      var p = x.p, st = x.st, m = x.m;
      return '<article class="pass-row' + (ui.deepPass === p.id ? ' deep-focus' : '') + '" data-pass-row="' + esc(p.id) + '">' +
        '<div class="pass-main">' +
        '<div class="pass-title"><span class="who">' + esc(m.name) + '</span><span class="what">' + esc(p.title) + '</span><span class="pill neutral">' + HC.kindLabel(p.kind) + '</span>' + statusPill(st.status) + (st.unpaid > 0 && !p.closed ? '<span class="pill danger">미수 ' + HC.won(st.unpaid) + '</span>' : '') + '</div>' +
        '<div class="pass-meta"><span>' + passRemainText(p, st) + '</span><span>' + (p.kind === 'period' ? '이용 ' + st.elapsed + '일 / ' + st.contractDays + '일' : '총 ' + p.totalCount + '회') + '</span><span>만료 <b>' + HC.fmtDate(st.expiry) + '</b>' + (st.daysLeft >= 0 ? ' (D-' + st.daysLeft + ')' : ' (지남)') + '</span><span>시작 <b>' + HC.fmtDate(p.start) + '</b></span>' + (p.holdDays ? '<span>홀딩 <b>' + p.holdDays + '일</b></span>' : '') + '</div>' +
        '<div class="pass-prog">' + passBar(p, st) + '<span class="nowrap">' + (p.kind === 'count' ? '사용 ' + st.used + '회' : '남은 ' + Math.max(0, st.daysLeft) + '일') + '</span></div>' +
        '</div>' +
        '<div class="pass-side"><div class="pass-amt"><b>' + HC.won(p.price) + '</b><span>결제 ' + HC.won(st.paid) + (st.unpaid > 0 ? ' · 미수 ' + HC.won(st.unpaid) : '') + '</span></div>' +
        '<div class="pass-actions">' +
        (!p.closed && st.status !== 'used_up' && st.status !== 'expired' ? '<button class="btn xs" type="button" data-act="go-att" data-id="' + esc(p.id) + '">출석</button>' : '') +
        (!p.closed && st.unpaid > 0 ? '<button class="btn xs" type="button" data-act="pay-pass" data-id="' + esc(p.id) + '">결제 추가</button>' : '') +
        (!p.closed ? '<button class="btn xs" type="button" data-act="refund-pass" data-id="' + esc(p.id) + '">환불 계산</button>' : '') +
        '<button class="btn xs" type="button" data-act="edit-pass" data-id="' + esc(p.id) + '">' + IC.edit + ' 수정</button>' +
        '</div></div></article>';
    }).join('') + '</div>';
    return html;
  }

  /* ---------- 출결 ---------- */
  function viewAttendance() {
    var c = ctx();
    var q = (ui.attQuery || '').trim().toLowerCase();
    var list = passesWithStat().filter(function (x) {
      if (x.p.closed) return false;
      if (x.st.status === 'expired') return false;
      if (!q) return true;
      return (x.m.name + ' ' + x.p.title).toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return (a.m.name || '').localeCompare(b.m.name || '', 'ko'); });

    if (ui.attSel && !passById(ui.attSel)) ui.attSel = null;
    var sel = ui.attSel ? passesWithStat().filter(function (x) { return x.p.id === ui.attSel; })[0] : null;

    var html = '<div class="att-layout"><section class="card"><div class="card-head"><div><div class="card-title">수강권 고르기</div><div class="card-sub">오늘 온 회원의 수강권을 누르세요.</div></div></div>' +
      '<div class="att-picker">' +
      '<div class="form-grid"><div class="field"><label for="att-date">수업 날짜</label><input id="att-date" type="date" data-input="att-date" value="' + esc(ui.attDate) + '" /></div>' +
      '<div class="field"><label for="att-q">회원·수강권 검색</label><input id="att-q" type="search" data-input="att-q" value="' + esc(ui.attQuery) + '" placeholder="이름 또는 상품명" /></div></div>' +
      '<div class="att-members" id="att-members">' + (list.length ? list.map(function (x) {
        return '<button class="att-member' + (ui.attSel === x.p.id ? ' sel' : '') + '" type="button" data-act="pick-att" data-id="' + esc(x.p.id) + '">' +
          '<span class="avatar ' + avatarCls(x.m.id) + '">' + esc(initials(x.m.name)) + '</span>' +
          '<span class="am-main"><span class="am-name">' + esc(x.m.name) + ' ' + statusPill(x.st.status) + '</span><span class="am-sub">' + esc(x.p.title) + ' · ' + (x.p.kind === 'count' ? '잔여 ' + x.st.remaining + '/' + x.p.totalCount + '회' : 'D-' + x.st.daysLeft) + ' · 만료 ' + HC.fmtDate(x.st.expiry) + '</span></span>' +
          '</button>';
      }).join('') : '<div class="empty" style="padding:24px 8px"><p>' + (state.passes.length ? '검색 결과가 없어요.' : '먼저 수강권을 발급해 주세요.') + '</p></div>') + '</div></div></section>';

    /* 기록 폼 */
    html += '<section class="card"><div class="card-head"><div><div class="card-title">출결 기록</div><div class="card-sub">상태를 고르고 기록하면 차감 회차가 바로 계산됩니다.</div></div></div><div class="att-form">' +
      (sel ? '<div class="selected-box"><b>' + esc(sel.m.name) + '</b> · ' + esc(sel.p.title) + '<br/><span class="muted">' + (sel.p.kind === 'count' ? '잔여 ' + sel.st.remaining + '회 / ' + sel.p.totalCount + '회' : '남은 ' + Math.max(0, sel.st.daysLeft) + '일') + ' · ' + HC.fmtDate(ui.attDate, 'mdw') + '</span></div>' : '<div class="selected-box muted">왼쪽에서 수강권을 고르면 여기에 표시됩니다.</div>') +
      '<div><div class="field-label" style="margin-bottom:5px">출결 상태</div><div class="status-btns">' +
      [['present', '출석', '1회 차감'], ['noshow', '노쇼', (state.settings.deductNoshow || 0) + '회 차감'], ['cancel_same', '당일취소', (state.settings.deductCancelSame || 0) + '회 차감'], ['cancel_before', '사전취소', (state.settings.deductCancelBefore || 0) + '회 차감'], ['hold', '휴강', '차감 없음']].map(function (s) {
        return '<button class="st-btn' + (ui.attStatus === s[0] ? ' on' : '') + '" type="button" data-act="set-att-status" data-st="' + s[0] + '"><b>' + s[1] + '</b><small>' + s[2] + '</small></button>';
      }).join('') + '</div></div>' +
      '<div class="field"><label for="att-memo">메모 (선택)</label><input id="att-memo" type="text" maxlength="120" placeholder="예: 허리 컨디션 좋아짐, 어깨 통증 호소" /></div>' +
      '<div class="btn-row"><button class="btn primary" type="button" data-act="log-att"' + (sel ? '' : ' disabled') + '>' + IC.check + ' 기록하기</button></div>' +
      '</div></section></div>';

    /* 월별 기록 */
    var ym = ui.attMonth;
    var ms = HC.monthSummary(state, ym, today());
    var rows = ms.sessions.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
    html += '<section class="card" style="margin-top:16px"><div class="card-head"><div><div class="card-title">출결 기록부</div><div class="card-sub">잘못 누른 기록은 지우면 차감이 바로 되돌아옵니다.</div></div>' +
      '<div class="month-nav"><button class="icon-btn" type="button" data-act="att-prev" aria-label="이전 달">' + IC.chevL + '</button><b>' + HC.monthLabel(ym) + '</b><button class="icon-btn" type="button" data-act="att-next" aria-label="다음 달">' + IC.chevR + '</button></div></div>' +
      '<div class="card-body" style="padding-top:12px"><div class="summary-strip" style="margin-bottom:12px">' +
      '<div class="sum-cell"><span>출석</span><b>' + ms.cnt.present + '회</b></div>' +
      '<div class="sum-cell"><span>노쇼 · 당일취소</span><b>' + (ms.cnt.noshow + ms.cnt.cancel_same) + '건</b></div>' +
      '<div class="sum-cell"><span>사전취소 · 휴강</span><b>' + (ms.cnt.cancel_before + ms.cnt.hold) + '건</b></div>' +
      '<div class="sum-cell"><span>차감 회차</span><b>' + ms.deductTotal + '회</b></div></div>' +
      (rows.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>날짜</th><th>회원</th><th>수강권</th><th>상태</th><th class="num">차감</th><th>메모</th><th></th></tr></thead><tbody>' +
        rows.map(function (s) {
          var p = passById(s.passId), m = memberById(s.memberId);
          return '<tr><td class="nowrap num">' + HC.fmtDate(s.date, 'mdw') + '</td><td class="who">' + esc(m ? m.name : '–') + '</td><td>' + esc(p ? p.title : '–') + '</td>' +
            '<td><span class="dot-st st-' + s.status + '">' + HC.sessionLabel(s.status) + '</span></td><td class="num">' + (s.deduct ? '-' + s.deduct : '0') + '</td><td class="memo">' + esc(s.memo || '') + '</td>' +
            '<td class="right"><button class="btn xs ghost" type="button" data-act="del-session" data-id="' + esc(s.id) + '" aria-label="이 기록 삭제">' + IC.trash + '</button></td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty" style="padding:22px 8px"><p>이 달에는 아직 출결 기록이 없어요.</p></div>') +
      '</div></section>';
    return html;
  }

  /* ---------- 환불 계산 ---------- */
  function refundCandidates() {
    return passesWithStat().filter(function (x) { return !x.p.closed; }).sort(function (a, b) {
      return (b.st.remaining != null ? b.st.remaining : 1) - (a.st.remaining != null ? a.st.remaining : 1);
    });
  }
  function currentRefund() {
    if (!ui.refundPass) {
      var cand = refundCandidates();
      if (cand.length) ui.refundPass = cand[0].p.id; else return null;
    }
    var p = passById(ui.refundPass);
    if (!p || p.closed) {
      var cand2 = refundCandidates();
      if (!cand2.length) { ui.refundPass = null; return null; }
      ui.refundPass = cand2[0].p.id; p = cand2[0].p;
      ui.refundUsed = null; ui.refundDays = null; ui.refundStarted = null;
    }
    var st = HC.passStat(p, ctx());
    var started = ui.refundStarted == null ? (HC.daysBetween(today(), p.start) <= 0) : !!ui.refundStarted;
    var input = { kind: p.kind, price: p.price, penaltyRate: (Number(state.settings.penaltyRate) || 10) / 100, reason: ui.refundReason, started: started };
    if (p.kind === 'count') {
      input.totalCount = p.totalCount;
      input.usedCount = ui.refundUsed == null ? st.used : HC.clamp(Math.round(Number(ui.refundUsed) || 0), 0, p.totalCount);
    } else {
      input.totalDays = st.contractDays;
      input.elapsedDays = ui.refundDays == null ? st.elapsed : HC.clamp(Math.round(Number(ui.refundDays) || 0), 0, st.contractDays);
    }
    var r = HC.calcRefund(input);
    r.pass = p; r.member = memberById(p.memberId); r.stat = st; r.started = started;
    r.totalCount = p.totalCount || null; r.totalDays = st.contractDays;
    r.usedCount = p.kind === 'count' ? HC.clamp(Math.round(Number(input.usedCount) || 0), 0, p.totalCount) : null;
    r.elapsedDays = p.kind === 'period' ? HC.clamp(Math.round(Number(input.elapsedDays) || 0), 0, st.contractDays) : null;
    return r;
  }
  function refundResultHTML(r) {
    if (!r) return '';
    var pr = Math.round(r.penaltyRate * 100);
    var minusOrPlus = r.reason === 'studio' ? '+' : r.reason === 'misdescribed' ? '' : '−';
    var usedLabel = r.kind === 'count' ? '이용 대금 (' + r.usedCount + '/' + r.totalCount + '회)' : '이용 대금 (' + r.elapsedDays + '/' + r.totalDays + '일)';
    var usedFormula = r.kind === 'count' ? HC.num(r.price) + ' × ' + r.usedCount + ' ÷ ' + r.totalCount : HC.num(r.price) + ' × ' + r.elapsedDays + ' ÷ ' + r.totalDays;
    var summary = '';
    if (r.reason === 'misdescribed') summary = '계약·광고 내용이 실제와 달라 이용료 전액을 돌려줍니다.';
    else if (r.reason === 'studio') summary = (r.started ? '업체 사정으로 중도 해지했어요. 이용한 만큼만 빼고 위약금을 더해 돌려줍니다.' : '업체 사정으로 이용 전 해지했어요. 이용료에 위약금을 더해 돌려줍니다.');
    else summary = (r.started ? '회원 사정으로 중도 해지했어요. 이용한 만큼과 위약금을 빼고 돌려줍니다.' : '회원 사정으로 이용 시작 전 해지했어요. 위약금만 빼고 돌려줍니다.');
    var rows = '';
    rows += '<div class="bk-row"><span>이용료 (실제 결제금액)</span><span>' + HC.won(r.price) + '</span></div>';
    if (r.reason !== 'misdescribed') {
      if (r.started) rows += '<div class="bk-row minus"><span>' + usedLabel + '<span class="bk-f">' + usedFormula + ' = ' + HC.won(r.usedPortion) + '</span></span><span>− ' + HC.won(r.usedPortion) + '</span></div>';
      if (r.reason === 'studio') rows += '<div class="bk-row plus"><span>위약금 (' + pr + '%)<span class="bk-f">' + HC.num(r.price) + ' × ' + pr + '% = ' + HC.won(r.penalty) + '</span></span><span>+ ' + HC.won(r.penalty) + '</span></div>';
      else rows += '<div class="bk-row minus"><span>위약금 (' + pr + '%)<span class="bk-f">' + HC.num(r.price) + ' × ' + pr + '% = ' + HC.won(r.penalty) + '</span></span><span>− ' + HC.won(r.penalty) + '</span></div>';
    }
    rows += '<div class="bk-row total"><span>환급액</span><span>' + HC.won(r.amount) + '</span></div>';
    return '<div class="result-card" id="refund-result-card"><div class="result-k">표준약관 기준 예상 환급액</div><div class="result-big">' + HC.num(r.amount) + '<small>원</small></div><div class="result-cap">' + summary + '</div><div class="breakdown">' + rows + '</div></div>';
  }
  function viewRefund() {
    var cand = refundCandidates();
    var r = currentRefund();
    var html = '';
    if (!cand.length) {
      return '<section class="card"><div class="empty"><div class="em-ico">' + IC.wallet + '</div><h3>환불을 계산할 수강권이 없어요</h3><p>수강권을 발급하면 여기서 표준약관 기준 환급액과 인쇄용 정산서를 만들 수 있습니다.</p><div class="btn-row"><a class="btn primary" href="#/passes">수강권 발급하러 가기</a></div></div></section>';
    }
    var opts = cand.map(function (x) {
      return '<option value="' + esc(x.p.id) + '"' + (x.p.id === ui.refundPass ? ' selected' : '') + '>' + esc(x.m.name) + ' · ' + esc(x.p.title) + ' (' + (x.p.kind === 'count' ? '잔여 ' + x.st.remaining + '/' + x.p.totalCount + '회' : 'D-' + x.st.daysLeft) + ')</option>';
    }).join('');

    html += '<div class="refund-layout"><div class="stack" style="min-width:0">' +
      '<section class="card rf-cond"><div class="card-head"><div><div class="card-title">환불 조건</div><div class="card-sub">수강권과 해지 사유를 고르면 바로 계산됩니다.</div></div></div><div class="card-body"><div class="form-grid">' +
      '<div class="field span2"><label for="rf-pass">수강권</label><select id="rf-pass" data-change="refund-pass">' + opts + '</select></div>' +
      (r ? '<div class="field"><label>회원</label><input type="text" value="' + esc(r.member.name) + '" readonly /></div>' +
        '<div class="field"><label>유형 · 실결제금액</label><input type="text" value="' + HC.kindLabel(r.kind) + ' · ' + HC.won(r.price) + '" readonly /></div>' +
        (r.kind === 'count'
          ? '<div class="field"><label for="rf-used">이용한 횟수 (총 ' + r.totalCount + '회)</label><input id="rf-used" type="number" min="0" max="' + r.totalCount + '" step="1" data-input="refund-used" value="' + r.usedCount + '" /><span class="hint">출결 기록에서 차감된 회차가 기본값입니다. 보강 등으로 다르면 고치세요.</span></div>'
          : '<div class="field"><label for="rf-days">지난 일수 (계약 ' + r.totalDays + '일)</label><input id="rf-days" type="number" min="0" max="' + r.totalDays + '" step="1" data-input="refund-days" value="' + r.elapsedDays + '" /><span class="hint">시작일부터 오늘까지 지난 일수입니다. 홀딩 일수를 뺀 실제 경과일로 고칠 수 있어요.</span></div>') +
        '<div class="field"><label>이용 시작 여부</label><div class="seg wide"><button type="button" class="' + (!r.started ? 'on' : '') + '" data-act="rf-started" data-v="0">시작 전</button><button type="button" class="' + (r.started ? 'on' : '') + '" data-act="rf-started" data-v="1">이용 중</button></div></div>' : '') +
      '<div class="field span2"><label>해지 사유</label><div class="seg wide">' +
      [['member', '회원 사정'], ['studio', '업체 사정'], ['misdescribed', '계약·광고와 다름']].map(function (x) {
        return '<button type="button" class="' + (ui.refundReason === x[0] ? 'on' : '') + '" data-act="rf-reason" data-v="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div></div>' +
      '</div><div class="btn-row" style="margin-top:14px">' +
      '<button class="btn" type="button" data-act="rf-print">' + IC.print + ' 환불 정산서 인쇄</button>' +
      '<button class="btn primary" type="button" data-act="rf-process">환불 처리 · 수강권 종료</button>' +
      '<button class="btn ghost" type="button" data-act="rf-reset">기본값으로</button>' +
      '</div></div></section>' +
      '<section class="card rf-rules"><div class="card-head"><div><div class="card-title">계산 기준</div><div class="card-sub">공정거래위원회 요가·필라테스 표준약관 (제10083호, 2026. 7. 16. 제정)</div></div></div><div class="card-body"><div class="rule-note">' +
      '<p><b>이용료</b>는 할인 전 정가가 아니라 <b>실제로 결제한 금액</b>입니다. <b>위약금</b>은 이용료의 10분의 1입니다.</p>' +
      '<div class="formula" style="margin:10px 0">회원 사정 · 이용 전   이용료 − 위약금\n회원 사정 · 이용 후   이용료 − (이용료 × 이용 횟수 ÷ 총 횟수) − 위약금\n기간제               이용료 − (이용료 × 지난 일수 ÷ 계약 일수) − 위약금\n업체 사정             같은 공제 후 위약금을 더해 환급\n계약·광고와 다름      이용료 전액 환급</div>' +
      '<p>소비자분쟁해결기준(공정위 고시 제2025-14호) 체육시설업 기준도 같은 식을 씁니다. 개별 계약서에 다르게 정한 내용이나 당사자 합의가 있으면 그쪽이 우선합니다. 이 계산은 참고용이며 법률 자문이 아닙니다.</p>' +
      '<p><a href="/guide/pilates-refund-2026/" target="_blank" rel="noopener">공식과 예시 8개, 자주 묻는 질문 자세히 보기</a></p>' +
      '</div></div></section>' +
      '</div>' +
      '<div class="stack rf-side" style="min-width:0">' + (r ? refundResultHTML(r) : '') +
      '<div class="warn-box rf-warn">' + IC.alert + '<span>환불 처리하면 수강권이 <b>종료</b>로 바뀌고 환불 기록이 남습니다. 지난 출결과 결제 내역은 지워지지 않습니다.</span></div>' +
      '</div></div>';

    /* 최근 환불 기록 */
    var refs = state.refunds.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    html += '<section class="card" style="margin-top:16px"><div class="card-head"><div><div class="card-title">환불 처리 기록</div><div class="card-sub">처리한 환불은 지우지 않고 남깁니다. 정산서를 다시 인쇄할 수 있어요.</div></div></div>' +
      (refs.length ? '<div class="card-body" style="padding-top:12px"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>환불일</th><th>회원</th><th>수강권</th><th>사유</th><th class="num">환급액</th><th></th></tr></thead><tbody>' +
        refs.map(function (rf) {
          var m = memberById(rf.memberId), p = passById(rf.passId);
          return '<tr><td class="nowrap num">' + HC.fmtDate(rf.date) + '</td><td class="who">' + esc(m ? m.name : '–') + '</td><td>' + esc(p ? p.title : '–') + '</td><td>' + HC.reasonLabel(rf.reason) + '</td><td class="num"><b>' + HC.won(rf.amount) + '</b></td><td class="right"><button class="btn xs" type="button" data-act="print-refund-doc" data-id="' + esc(rf.id) + '">' + IC.print + ' 정산서</button></td></tr>';
        }).join('') + '</tbody></table></div></div>' : '<div class="empty" style="padding:22px 8px"><p>아직 처리한 환불이 없어요.</p></div>') +
      '</section>';
    return html;
  }

  /* ---------- 리포트 ---------- */
  function viewReports() {
    var kind = ui.reportKind;
    var ym = ui.reportMonth;
    var memOpts = state.members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (ui.reportMember === m.id ? ' selected' : '') + '>' + esc(m.name) + '</option>'; }).join('');
    var html = '<section class="card"><div class="card-body"><div class="report-tools">' +
      '<div class="seg">' + [['monthly', '월 정산 리포트'], ['notice', '회원 잔여 안내문'], ['attendance', '출석 기록부']].map(function (k) {
        return '<button type="button" class="' + (kind === k[0] ? 'on' : '') + '" data-act="rep-kind" data-v="' + k[0] + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="btn-row">' +
      (kind !== 'notice' ? '<div class="month-nav"><button class="icon-btn" type="button" data-act="rep-prev" aria-label="이전 달">' + IC.chevL + '</button><b>' + HC.monthLabel(ym) + '</b><button class="icon-btn" type="button" data-act="rep-next" aria-label="다음 달">' + IC.chevR + '</button></div>' : '') +
      (kind === 'notice' ? '<div class="field" style="min-width:180px"><select id="rep-member" data-change="report-member" aria-label="회원 선택">' + (memOpts || '<option value="">회원 없음</option>') + '</select></div>' : '') +
      '<button class="btn primary" type="button" data-act="rep-print">' + IC.print + ' 인쇄 / PDF 저장</button>' +
      '</div></div>' +
      (!isPro() ? '<div class="info-box" style="margin-top:12px">' + IC.lock + '<span>무료판은 인쇄 문서 아래에 워터마크가 붙습니다. Pro 라이선스로 워터마크를 없앨 수 있어요.</span></div>' : '') +
      '</div></section>';

    var doc = buildReportDoc(kind);
    html += '<div class="paper-shell"><div class="paper" id="paper-preview">' + doc + '</div></div>';
    return html;
  }

  /* =========================================================
   *  인쇄 문서
   * ========================================================= */
  function watermark() {
    return isPro() ? '' : '<div class="doc-watermark">무료판 문서입니다 · 회차지기 Pro 라이선스로 워터마크를 없앨 수 있습니다.</div>';
  }
  function docHead(title, sub) {
    var s = state.studio;
    return '<div class="doc-head"><div class="doc-brand"><b>' + esc(s.name || '내 스튜디오') + '</b><span>' + esc([s.owner ? '대표 ' + s.owner : '', s.phone || '', s.account || ''].filter(Boolean).join(' · ')) + '</span></div>' +
      '<div class="doc-title"><h2>' + title + '</h2><p>' + sub + '</p></div></div>';
  }
  function docFoot(extra) {
    return '<div class="doc-foot"><span>' + esc(extra || '모든 기록은 작성자 브라우저에만 저장되었습니다') + '</span><span>회차지기 · HOECHA' + (isPro() ? ' Pro' : '') + '</span></div>';
  }

  function docMonthly(ym) {
    var c = ctx();
    var ms = HC.monthSummary(state, ym, today());
    var ov = HC.overview(state, today());
    var refRows = state.refunds.filter(function (x) { return HC.monthOf(x.date) === ym; });
    var refundPassIds = {}; refRows.forEach(function (rf) { refundPassIds[rf.passId] = true; });
    var passes = passesWithStat().filter(function (x) { return !x.p.closed || HC.monthOf(x.p.createdAt || x.p.start) === ym || refundPassIds[x.p.id]; });
    passes.sort(function (a, b) { return (a.m.name || '').localeCompare(b.m.name || '', 'ko'); });
    var byMember = {};
    ms.sessions.forEach(function (s) {
      var k = s.memberId;
      if (!byMember[k]) byMember[k] = { present: 0, noshow: 0, cancel_same: 0, cancel_before: 0, hold: 0, deduct: 0 };
      if (byMember[k][s.status] != null) byMember[k][s.status]++;
      byMember[k].deduct += Number(s.deduct) || 0;
    });
    var payRows = state.payments.filter(function (x) { return HC.monthOf(x.date) === ym; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    var t1 = '<table class="doc-table"><thead><tr><th>회원</th><th>수강권</th><th>구분</th><th class="num">차감/총</th><th class="num">잔여</th><th>만료</th><th class="num">결제금액</th><th class="num">미수</th><th>상태</th></tr></thead><tbody>';
    passes.forEach(function (x) {
      var p = x.p, st = x.st;
      t1 += '<tr><td>' + esc(x.m.name) + '</td><td>' + esc(p.title) + '</td><td>' + HC.kindLabel(p.kind) + '</td><td class="num">' + (p.kind === 'count' ? st.used + '/' + p.totalCount : '–') + '</td><td class="num">' + (p.kind === 'count' ? st.remaining + '회' : Math.max(0, st.daysLeft) + '일') + '</td><td>' + HC.fmtDate(st.expiry) + '</td><td class="num">' + HC.num(p.price) + '</td><td class="num">' + (st.unpaid ? HC.num(st.unpaid) : '–') + '</td><td>' + HC.statusLabel(st.status) + '</td></tr>';
    });
    t1 += '</tbody></table>';

    var t2 = '<table class="doc-table"><thead><tr><th>회원</th><th class="num">출석</th><th class="num">노쇼</th><th class="num">당일취소</th><th class="num">사전취소</th><th class="num">휴강</th><th class="num">차감 회차</th></tr></thead><tbody>';
    Object.keys(byMember).forEach(function (k) {
      var m = memberById(k), b = byMember[k];
      t2 += '<tr><td>' + esc(m ? m.name : '–') + '</td><td class="num">' + b.present + '</td><td class="num">' + b.noshow + '</td><td class="num">' + b.cancel_same + '</td><td class="num">' + b.cancel_before + '</td><td class="num">' + b.hold + '</td><td class="num"><b>' + b.deduct + '</b></td></tr>';
    });
    if (!Object.keys(byMember).length) t2 += '<tr><td colspan="7">이 달의 출결 기록이 없습니다.</td></tr>';
    t2 += '</tbody></table>';

    var t3 = '<table class="doc-table"><thead><tr><th>결제일</th><th>회원</th><th>수강권</th><th>수단</th><th class="num">금액</th></tr></thead><tbody>';
    payRows.forEach(function (x) {
      var m = memberById(x.memberId), p = passById(x.passId);
      t3 += '<tr><td>' + HC.fmtDate(x.date) + '</td><td>' + esc(m ? m.name : '–') + '</td><td>' + esc(p ? p.title : '–') + '</td><td>' + HC.methodLabel(x.method) + '</td><td class="num">' + HC.num(x.amount) + '</td></tr>';
    });
    if (!payRows.length) t3 += '<tr><td colspan="5">이 달의 결제 기록이 없습니다.</td></tr>';
    t3 += '<tr class="total"><td colspan="4">결제 합계</td><td class="num">' + HC.num(ms.paymentsTotal) + '원</td></tr></tbody></table>';

    var t4 = '';
    if (refRows.length) {
      t4 = '<div class="doc-sec"><h3>환불 내역</h3><table class="doc-table"><thead><tr><th>환불일</th><th>회원</th><th>수강권</th><th>사유</th><th class="num">환급액</th></tr></thead><tbody>' +
        refRows.map(function (rf) {
          var m = memberById(rf.memberId), p = passById(rf.passId);
          return '<tr><td>' + HC.fmtDate(rf.date) + '</td><td>' + esc(m ? m.name : '–') + '</td><td>' + esc(p ? p.title : '–') + '</td><td>' + HC.reasonLabel(rf.reason) + '</td><td class="num">' + HC.num(rf.amount) + '</td></tr>';
        }).join('') + '<tr class="total"><td colspan="4">환불 합계</td><td class="num">' + HC.num(ms.refundsTotal) + '원</td></tr></tbody></table></div>';
    }

    return '<div class="doc">' + docHead('월 정산 리포트', '기준월 ' + HC.monthLabel(ym) + ' · 발행 ' + HC.fmtStamp()) +
      '<div class="doc-kpis">' +
      '<div class="doc-kpi"><span>결제 매출 (현금 기준)</span><b>' + HC.num(ms.paymentsTotal) + '원</b></div>' +
      '<div class="doc-kpi"><span>차감 매출 (발생 기준)</span><b>' + HC.num(ms.earned) + '원</b></div>' +
      '<div class="doc-kpi"><span>선수금 (잔여 회차)</span><b>' + HC.num(ov.liability) + '원</b></div>' +
      '<div class="doc-kpi"><span>미수금</span><b>' + HC.num(ov.unpaid) + '원</b></div>' +
      '</div>' +
      '<div class="doc-sec"><h3>수강권 현황</h3>' + t1 + '</div>' +
      '<div class="doc-sec"><h3>이 달의 출결 집계</h3>' + t2 + '</div>' +
      '<div class="doc-sec"><h3>결제 내역</h3>' + t3 + '</div>' + t4 +
      '<p class="doc-note">· 결제 매출은 수강권 결제일 기준이고, 차감 매출은 실제 출석·노쇼 등으로 차감된 회차 × 회당 단가(결제금액 ÷ 총 회차)입니다. 두 숫자는 기준이 달라 서로 다릅니다.<br/>· 선수금은 아직 제공하지 않은 잔여 회차의 회당 단가 기준 금액이며, 중도 해지 시에는 표준약관의 위약금·이용 대금 공제가 별도로 적용됩니다.<br/>· 이 리포트는 스튜디오 내부 정산과 회원 안내용입니다.</p>' +
      watermark() + docFoot() + '</div>';
  }

  function openPassesOfMember(memberId, c) {
    return state.passes.filter(function (p) { return p.memberId === memberId && !p.closed; }).map(function (p) { return { p: p, st: HC.passStat(p, c) }; }).filter(function (x) { return x.st.status !== 'used_up' && x.st.status !== 'expired'; });
  }
  function docNotice(memberId) {
    var c = ctx();
    var m = memberById(memberId);
    if (!m) return '<div class="doc">회원을 선택해 주세요.</div>';
    var list = openPassesOfMember(memberId, c);
    var rows = list.map(function (x) {
      var p = x.p, st = x.st;
      return '<tr><td>' + esc(p.title) + '</td><td>' + HC.kindLabel(p.kind) + '</td><td class="num">' + (p.kind === 'count' ? st.remaining + ' / ' + p.totalCount + '회' : '–') + '</td><td>' + HC.fmtDate(st.expiry) + (st.daysLeft >= 0 ? ' (D-' + st.daysLeft + ')' : '') + '</td><td>' + HC.statusLabel(st.status) + '</td></tr>';
    }).join('');
    return '<div class="doc">' + docHead('수강권 잔여 안내', '발행 ' + HC.fmtStamp()) +
      '<div class="doc-hero"><div><div style="font-size:11px;color:#555">수신</div><div style="font-size:20px;font-weight:800;margin-top:2px">' + esc(m.name) + '님</div><div style="font-size:10.5px;color:#555;margin-top:3px">' + esc(m.phone || '') + '</div></div>' +
      '<div style="text-align:right;font-size:10.5px;color:#555">' + esc(state.studio.name || '') + '<br/>' + esc(state.studio.phone || '') + '</div></div>' +
      '<div class="doc-sec"><h3>이용 중인 수강권</h3>' +
      (list.length ? '<table class="doc-table"><thead><tr><th>상품</th><th>구분</th><th class="num">남은 횟수</th><th>만료일</th><th>상태</th></tr></thead><tbody>' + rows + '</tbody></table>' : '<p class="doc-note">현재 이용 중인 수강권이 없습니다.</p>') + '</div>' +
      '<div class="doc-sec"><h3>안내 말씀</h3><p style="font-size:11.5px;line-height:1.75;margin:0">' +
      (list.length
        ? '남은 횟수와 만료일을 위와 같이 안내드립니다. 만료일이 지나기 전에 남은 횟수를 모두 이용해 주시고, 연장이나 재등록이 필요하시면 편하게 연락 주세요.<br/>수업 일정 변경·취소는 정해진 마감 시간 전에 미리 알려 주시면 됩니다.'
        : '새 수강권 등록이나 다음 예약은 편하게 문의해 주세요.') +
      '</p></div>' +
      '<div class="doc-sec"><h3>문의</h3><table class="doc-ledger"><tr><td>스튜디오</td><td>' + esc(state.studio.name || '') + '</td></tr><tr><td>대표</td><td>' + esc(state.studio.owner || '') + '</td></tr><tr><td>연락처</td><td>' + esc(state.studio.phone || '') + '</td></tr><tr><td>입금 계좌</td><td>' + esc(state.studio.account || '') + '</td></tr></table></div>' +
      watermark() + docFoot('회원 안내용 문서 · 개인 정보가 포함될 수 있으니 전달에 주의하세요') + '</div>';
  }

  function docAttendance(ym) {
    var ms = HC.monthSummary(state, ym, today());
    var rows = ms.sessions.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var body = rows.map(function (s) {
      var m = memberById(s.memberId), p = passById(s.passId);
      return '<tr><td>' + HC.fmtDate(s.date) + ' (' + HC.weekday(s.date) + ')</td><td>' + esc(m ? m.name : '–') + '</td><td>' + esc(p ? p.title : '–') + '</td><td>' + HC.sessionLabel(s.status) + '</td><td class="num">' + (s.deduct ? '-' + s.deduct : '0') + '</td><td>' + esc(s.memo || '') + '</td></tr>';
    }).join('');
    return '<div class="doc">' + docHead('출석 기록부', '기준월 ' + HC.monthLabel(ym) + ' · 발행 ' + HC.fmtStamp()) +
      '<div class="doc-kpis"><div class="doc-kpi"><span>출석</span><b>' + ms.cnt.present + '회</b></div><div class="doc-kpi"><span>노쇼</span><b>' + ms.cnt.noshow + '건</b></div><div class="doc-kpi"><span>당일·사전취소</span><b>' + (ms.cnt.cancel_same + ms.cnt.cancel_before) + '건</b></div><div class="doc-kpi"><span>차감 회차</span><b>' + ms.deductTotal + '회</b></div></div>' +
      '<div class="doc-sec"><h3>기록</h3><table class="doc-table"><thead><tr><th>날짜</th><th>회원</th><th>수강권</th><th>상태</th><th class="num">차감</th><th>메모</th></tr></thead><tbody>' +
      (body || '<tr><td colspan="6">이 달의 출결 기록이 없습니다.</td></tr>') + '</tbody></table></div>' +
      '<p class="doc-note">출석·노쇼·당일취소·사전취소·휴강의 차감 회차는 스튜디오 설정을 따릅니다.</p>' + watermark() + docFoot() + '</div>';
  }

  function docRefund(rf) {
    var m = memberById(rf.memberId), p = passById(rf.passId);
    var pr = Math.round((rf.penaltyRate != null ? rf.penaltyRate : (state.settings.penaltyRate || 10) / 100) * 100);
    var isCount = rf.kind !== 'period';
    var usedTxt = isCount ? (rf.usedCount + '회 / 총 ' + rf.totalCount + '회') : (rf.elapsedDays + '일 / 계약 ' + rf.totalDays + '일');
    var formula = isCount ? HC.num(rf.price) + ' × ' + rf.usedCount + ' ÷ ' + rf.totalCount : HC.num(rf.price) + ' × ' + rf.elapsedDays + ' ÷ ' + rf.totalDays;
    return '<div class="doc">' + docHead('환불 정산 확인서', '환불일 ' + HC.fmtDate(rf.date) + ' · 발행 ' + HC.fmtStamp()) +
      '<div class="doc-sec"><h3>회원과 수강권</h3><table class="doc-ledger">' +
      '<tr><td>회원</td><td>' + esc(m ? m.name : '–') + ' (' + esc(m && m.phone ? m.phone : '연락처 없음') + ')</td></tr>' +
      '<tr><td>수강권</td><td>' + esc(p ? p.title : '–') + ' · ' + (isCount ? '횟수제' : '기간제') + '</td></tr>' +
      '<tr><td>시작일</td><td>' + (p ? HC.fmtDate(p.start) : '–') + '</td></tr>' +
      '<tr><td>해지 사유</td><td>' + HC.reasonLabel(rf.reason) + (rf.started ? ' · 이용 시작 후' : ' · 이용 시작 전') + '</td></tr>' +
      '<tr><td>이용 내역</td><td>' + usedTxt + '</td></tr>' +
      '</table></div>' +
      '<div class="doc-sec"><h3>정산 내역</h3><table class="doc-table"><thead><tr><th>항목</th><th>산식</th><th class="num">금액</th></tr></thead><tbody>' +
      '<tr><td>이용료 (실제 결제금액)</td><td>단건 결제</td><td class="num">' + HC.num(rf.price) + '원</td></tr>' +
      (rf.reason !== 'misdescribed'
        ? (rf.started ? '<tr><td>이용 대금 (공제)</td><td>' + formula + '</td><td class="num">− ' + HC.num(rf.usedPortion) + '원</td></tr>' : '') +
          (rf.reason === 'studio' ? '<tr><td>위약금 (' + pr + '%)</td><td>이용료 × ' + pr + '%</td><td class="num">+ ' + HC.num(rf.penalty) + '원</td></tr>' : '<tr><td>위약금 (' + pr + '%)</td><td>이용료 × ' + pr + '%</td><td class="num">− ' + HC.num(rf.penalty) + '원</td></tr>')
        : '<tr><td colspan="2">계약·광고 내용이 실제와 달라 이용료 전액 환급</td><td class="num">0원</td></tr>') +
      '<tr class="total"><td>환급액</td><td>이용료 − 이용 대금 ± 위약금</td><td class="num">' + HC.num(rf.amount) + '원</td></tr></tbody></table></div>' +
      '<p class="doc-note">· 이 계산은 공정거래위원회 「요가·필라테스 표준약관」(제10083호, 2026. 7. 16. 제정)의 환급 기준에 따른 것입니다. 이용료는 할인 전 정가가 아니라 실제 결제금액이며, 위약금은 이용료의 10분의 1입니다.<br/>· 「소비자분쟁해결기준」(공정거래위원회 고시 제2025-14호) 체육시설업 기준도 같은 계산식을 씁니다.<br/>· 개별 계약서에 다르게 정한 내용이나 당사자 합의가 있으면 그 내용이 우선합니다.<br/>· 환불 수단: ' + HC.methodLabel(rf.method || 'bank') + (rf.memo ? ' · 메모: ' + esc(rf.memo) : '') + '</p>' +
      '<p style="font-size:11px;margin-top:12px">위와 같이 정산하였음을 확인합니다.</p>' +
      '<div class="doc-sign"><div>회원 (서명 또는 날짜)</div><div>사업자 ' + esc(state.studio.name || '') + ' (서명)</div></div>' +
      watermark() + docFoot() + '</div>';
  }

  function docRefundCalc(r) {
    /* 화면의 계산 미리보기용 (환불 처리 전) */
    var rf = {
      memberId: r.member.id, passId: r.pass.id, date: today(), reason: r.reason, started: r.started,
      price: r.price, usedPortion: r.usedPortion, penalty: r.penalty, amount: r.amount,
      usedCount: r.usedCount, totalCount: r.totalCount, elapsedDays: r.elapsedDays, totalDays: r.totalDays,
      kind: r.kind, penaltyRatio: r.penaltyRate, method: 'bank', memo: '환불 처리 전 미리보기'
    };
    var m = r.member, p = r.pass;
    var pr = Math.round(r.penaltyRate * 100);
    var isCount = r.kind === 'count';
    var usedTxt = isCount ? (r.usedCount + '회 / 총 ' + r.totalCount + '회') : (r.elapsedDays + '일 / 계약 ' + r.totalDays + '일');
    var formula = isCount ? HC.num(r.price) + ' × ' + r.usedCount + ' ÷ ' + r.totalCount : HC.num(r.price) + ' × ' + r.elapsedDays + ' ÷ ' + r.totalDays;
    /* docRefund expects rf.penaltyRate in 0..1; 사전 미리보기에서는 화면용 비율을 그대로 전달 */
    return docRefund(Object.assign({}, rf, { penaltyRate: r.penaltyRate }));
  }

  function buildReportDoc(kind) {
    if (kind === 'notice') {
      var mid = ui.reportMember || (state.members[0] && state.members[0].id);
      ui.reportMember = mid;
      return docNotice(mid);
    }
    if (kind === 'attendance') return docAttendance(ui.reportMonth);
    return docMonthly(ui.reportMonth);
  }

  function printDoc(html) {
    var pr = document.getElementById('print-root');
    pr.innerHTML = html;
    window.__hoechaPrintDoc = html;
    setTimeout(function () { window.print(); }, 20);
  }

  /* ---------- 데이터·설정 ---------- */
  function viewData() {
    var pro = isPro();
    var lim = HC.LIMITS;
    var usage = [
      ['회원', ownCount('members'), lim.members],
      ['수강권', ownCount('passes'), lim.passes],
      ['출결', ownCount('sessions'), lim.sessions]
    ];
    var hasSample = state.members.some(function (m) { return m.sample; });
    var html = '<div class="data-grid"><div class="stack" style="min-width:0">' +
      /* 라이선스 */
      '<section class="card"><div class="lic-card' + (pro ? ' pro' : '') + '">' +
      '<div class="lic-badge">' + (pro ? IC.crown : IC.lock) + '</div>' +
      '<div class="lic-main"><div class="lic-state">' + (pro ? 'Pro 라이선스 활성화됨' : '무료판으로 사용 중') + '</div>' +
      '<div class="lic-sub">' + (pro ? '모든 기능이 열려 있습니다. 라이선스 번호 ' + esc((state.license && state.license.serial) || '') + ' · 이 브라우저에만 저장됩니다.' : 'Pro는 한 번 결제로 평생 씁니다. ' + HC.won(CFG.priceKRW) + ' · 구독 없음. 무료판은 회원 3명 · 수강권 3개 · 출결 20건까지, 인쇄 문서에 워터마크가 붙습니다.') + '</div>' +
      (!pro ? '<div class="usage-list">' + usage.map(function (u) { return '<span class="usage' + (u[1] >= u[2] ? ' full' : '') + '">' + u[0] + ' ' + u[1] + '/' + u[2] + '</span>'; }).join('') + (hasSample ? '<span class="usage">샘플 자료는 한도에서 뺍니다</span>' : '') + '</div>' : '') +
      '</div></div>' +
      '<div class="card-body" style="padding-top:0"><div class="btn-row">' +
      (!pro ? '<a class="btn primary" href="' + esc(CFG.payUrl) + '" target="_blank" rel="noopener">Pro 구매 페이지 열기</a><button class="btn" type="button" data-act="open-license">라이선스 키 입력</button>' : '<button class="btn" type="button" data-act="open-license">라이선스 관리</button>') +
      '</div><p class="rule-note" style="margin-top:10px">결제 후 받은 키를 입력하면 이 브라우저에서 잠금이 풀립니다. 인터넷 연결 없이도 키를 확인합니다.</p></div></section>' +

      /* 스튜디오 정보 */
      '<section class="card"><div class="card-head"><div><div class="card-title">스튜디오 정보</div><div class="card-sub">인쇄 문서 머리글과 안내문에 들어갑니다.</div></div></div><div class="card-body"><div class="form-grid">' +
      '<div class="field"><label for="st-name">스튜디오 이름</label><input id="st-name" type="text" maxlength="40" value="' + esc(state.studio.name) + '" placeholder="예: 바른결 필라테스" /></div>' +
      '<div class="field"><label for="st-owner">대표 이름</label><input id="st-owner" type="text" maxlength="30" value="' + esc(state.studio.owner) + '" placeholder="예: 김하연" /></div>' +
      '<div class="field"><label for="st-phone">연락처</label><input id="st-phone" type="tel" maxlength="30" value="' + esc(state.studio.phone) + '" placeholder="예: 02-555-0148" /></div>' +
      '<div class="field"><label for="st-account">입금 계좌</label><input id="st-account" type="text" maxlength="80" value="' + esc(state.studio.account) + '" placeholder="예: 국민은행 123456-78-901234 (예금주 김하연)" /></div>' +
      '<div class="field span2"><label for="st-memo">주소·운영 시간 메모</label><input id="st-memo" type="text" maxlength="120" value="' + esc(state.studio.memo) + '" placeholder="예: 서울 마포구 … · 평일 07:00–21:00" /></div>' +
      '</div><div class="btn-row" style="margin-top:12px"><button class="btn primary" type="button" data-act="save-studio">스튜디오 정보 저장</button></div></div></section>' +

      /* 규칙 */
      '<section class="card"><div class="card-head"><div><div class="card-title">출결 · 환불 규칙</div><div class="card-sub">바꾸면 앞으로 기록하는 출결과 계산에만 적용됩니다.</div></div></div><div class="card-body"><div class="form-grid">' +
      '<div class="field"><label for="set-noshow">노쇼 차감 (회)</label><input id="set-noshow" type="number" min="0" max="5" step="1" value="' + state.settings.deductNoshow + '" /></div>' +
      '<div class="field"><label for="set-csame">당일취소 차감 (회)</label><input id="set-csame" type="number" min="0" max="5" step="1" value="' + state.settings.deductCancelSame + '" /></div>' +
      '<div class="field"><label for="set-cbefore">사전취소 차감 (회)</label><input id="set-cbefore" type="number" min="0" max="5" step="1" value="' + state.settings.deductCancelBefore + '" /></div>' +
      '<div class="field"><label for="set-penalty">환불 위약금 (%)</label><input id="set-penalty" type="number" min="0" max="30" step="1" value="' + state.settings.penaltyRate + '" /><span class="hint">표준약관 기준은 10%입니다.</span></div>' +
      '<div class="field"><label for="set-warn">만료 임박 기준 (일)</label><input id="set-warn" type="number" min="1" max="60" step="1" value="' + state.settings.expiryWarnDays + '" /></div>' +
      '<div class="field"><label for="set-low">잔여 적음 기준 (회)</label><input id="set-low" type="number" min="1" max="10" step="1" value="' + state.settings.lowRemainCount + '" /></div>' +
      '<div class="field"><label for="set-dormant">휴면 기준 (일)</label><input id="set-dormant" type="number" min="7" max="120" step="1" value="' + state.settings.dormantDays + '" /></div>' +
      '<div class="field"><label for="set-validity">기본 유효기간 (개월)</label><input id="set-validity" type="number" min="1" max="24" step="1" value="' + state.settings.defaultValidityMonths + '" /></div>' +
      '</div><div class="btn-row" style="margin-top:12px"><button class="btn primary" type="button" data-act="save-rules">규칙 저장</button></div></div></section>' +
      '</div>' +

      '<div class="stack" style="min-width:0">' +
      /* 백업 */
      '<section class="card"><div class="card-head"><div><div class="card-title">백업 · 내보내기</div><div class="card-sub">브라우저 데이터를 지우기 전에는 꼭 JSON 백업을 받아 두세요.</div></div></div><div class="card-body">' +
      '<div class="btn-row"><button class="btn primary" type="button" data-act="export-json">' + IC.download + ' JSON 백업 (무료)</button><button class="btn" type="button" data-act="import-json">' + IC.upload + ' JSON 복원</button></div>' +
      '<input type="file" id="import-file" accept="application/json,.json" hidden />' +
      '<div class="sub-head" style="margin-top:16px">CSV 내보내기 ' + (pro ? '' : '<span class="pill warn">Pro</span>') + '</div>' +
      '<div class="btn-row" style="margin-top:6px">' + [['members', '회원'], ['passes', '수강권'], ['sessions', '출결'], ['payments', '결제'], ['refunds', '환불']].map(function (x) {
        return '<button class="btn sm" type="button" data-act="export-csv" data-v="' + x[0] + '">' + x[1] + ' CSV</button>';
      }).join('') + '</div>' +
      '<div class="info-box" style="margin-top:14px">' + IC.shield + '<span>모든 기록은 이 브라우저의 저장 공간(localStorage)에만 있습니다. 회원 이름·연락처·건강 메모가 서버로 전송되지 않습니다.</span></div>' +
      '</div></section>' +

      /* 샘플·초기화 */
      '<section class="card danger-zone"><div class="card-head"><div><div class="card-title">샘플 · 초기화</div><div class="card-sub">내려받기 전에 JSON 백업을 권합니다.</div></div></div><div class="card-body"><div class="btn-row">' +
      '<button class="btn" type="button" data-act="load-sample">샘플 자료 불러오기</button>' +
      '<button class="btn danger" type="button" data-act="wipe-data">' + IC.trash + ' 모든 기록 지우기</button>' +
      '</div><p class="rule-note" style="margin-top:10px">샘플 자료는 가상의 스튜디오와 회원 12명으로 만든 예시입니다. 불러오면 지금 기록을 덮어씁니다. 스튜디오 정보와 라이선스는 유지됩니다.</p></div></section>' +
      '</div></div>';
    return html;
  }

  /* =========================================================
   *  MODALS
   * ========================================================= */
  var modalStack = [];
  function openModal(opts) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '<div class="modal-ov" data-ov><div class="modal ' + (opts.size || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
      '<div class="modal-head"><div><div class="modal-title">' + opts.title + '</div>' + (opts.sub ? '<div class="modal-sub">' + opts.sub + '</div>' : '') + '</div><button class="modal-x" type="button" data-act="close-modal" aria-label="닫기">' + IC.x + '</button></div>' +
      '<div class="modal-body">' + (opts.body || '') + '</div>' + (opts.foot ? '<div class="modal-foot">' + opts.foot + '</div>' : '') + '</div></div>';
    var ov = root.querySelector('.modal-ov');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) closeModal(); });
    if (opts.onMount) opts.onMount(root);
    var f = root.querySelector('.modal-body input:not([readonly]):not([type=hidden]), .modal-body select, .modal-body textarea');
    if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
    modalStack = [];
    ui.openMemberId = null;
  }
  function openConfirm(opts) {
    openModal({
      title: opts.title, sub: opts.sub || '', size: 'sm',
      body: '<p style="font-size:13.5px;color:var(--ink-2);line-height:1.6">' + (opts.body || '') + '</p>',
      foot: '<button class="btn" type="button" data-act="close-modal">취소</button><button class="btn ' + (opts.danger ? 'danger' : 'primary') + '" type="button" id="confirm-ok">' + esc(opts.ok || '확인') + '</button>',
      onMount: function (root) {
        root.querySelector('#confirm-ok').addEventListener('click', function () { closeModal(); opts.onOk(); });
      }
    });
  }
  function paywall(reason) {
    openModal({
      title: '무료 체험 한도에 닿았어요', size: 'sm',
      body: '<div class="paywall"><div class="paywall-hero"><small>회차지기 PRO · 평생 라이선스</small><div class="paywall-price">' + HC.won(CFG.priceKRW) + '<span>1회 결제 · 구독 없음</span></div><p>' + esc(reason || '계속 기록하려면 Pro가 필요합니다.') + ' 지금까지 넣은 기록은 그대로 남아 있고, 라이선스 키를 넣는 즉시 풀립니다.</p></div>' +
        '<ul class="paywall-list"><li>회원 · 수강권 · 출결 기록 제한 없음</li><li>인쇄·PDF 문서 워터마크 제거</li><li>CSV 내보내기</li><li>이 브라우저에만 저장 · 서버 전송 0</li></ul>' +
        '<p class="paywall-note" style="margin-top:10px">무료판은 회원 3명 · 수강권 3개 · 출결 20건까지 쓸 수 있고, 문서 인쇄는 워터마크와 함께 됩니다.</p></div>',
      foot: '<button class="btn" type="button" data-act="close-modal">나중에</button><button class="btn" type="button" data-act="open-license">라이선스 키 입력</button><a class="btn primary" href="' + esc(CFG.payUrl) + '" target="_blank" rel="noopener">구매 페이지 열기</a>'
    });
  }
  function openLicense() {
    var pro = isPro();
    openModal({
      title: pro ? '라이선스 관리' : '라이선스 키 입력', size: 'sm',
      sub: pro ? '이 브라우저에 Pro가 활성화되어 있습니다.' : '구매 후 받은 키를 붙여 넣으세요. 형식: HOECHA-XXXXXXXX-XXXXXXXXXXXXXXXX',
      body: pro
        ? '<div class="info-box">' + IC.shield + '<span>활성화된 키: <b>' + esc(state.license.key) + '</b><br/>번호 ' + esc(state.license.serial || '') + ' · ' + esc((state.license.activatedAt || '').slice(0, 10)) + ' 활성화</span></div><p class="rule-note">이 브라우저에만 저장됩니다. 다른 기기에서 쓰려면 같은 키를 다시 입력하세요.</p>'
        : '<div class="field"><label for="lic-key">라이선스 키</label><input id="lic-key" type="text" autocomplete="off" spellcheck="false" placeholder="HOECHA-1A2B3C4D-0123456789ABCDEF" /></div><p class="err-msg" id="lic-err" style="display:none;color:var(--red);font-size:12px"></p><p class="rule-note">키는 인터넷 연결 없이 이 브라우저 안에서 확인됩니다.</p>',
      foot: pro
        ? '<button class="btn" type="button" data-act="remove-license">이 브라우저에서 해제</button><button class="btn primary" type="button" data-act="close-modal">닫기</button>'
        : '<button class="btn" type="button" data-act="close-modal">취소</button><button class="btn primary" type="button" data-act="save-license">확인</button>',
      onMount: function (root) {
        var inp = root.querySelector('#lic-key');
        if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); applyLicense(); } });
      }
    });
  }
  function applyLicense() {
    var inp = document.getElementById('lic-key');
    var err = document.getElementById('lic-err');
    var v = HC.verifyLicense(inp ? inp.value : '');
    if (!v.ok) {
      if (err) { err.style.display = 'block'; err.textContent = v.reason === 'empty' ? '키를 입력해 주세요.' : '키가 올바르지 않습니다. 하이픈까지 그대로 붙여 넣어 주세요.'; }
      if (inp) { inp.focus(); inp.select && inp.select(); }
      return;
    }
    state.license = { key: v.key, serial: v.serial, activatedAt: new Date().toISOString() };
    save(); closeModal(); render(); toast('Pro 라이선스가 활성화되었습니다.');
  }

  /* 회원 상세 */
  function openMember(id) {
    var m = memberById(id); if (!m) return;
    ui.openMemberId = id;
    var c = ctx();
    var mp = state.passes.filter(function (p) { return p.memberId === id; }).map(function (p) { return { p: p, st: HC.passStat(p, c) }; });
    mp.sort(function (a, b) { return (a.p.closed ? 1 : 0) - (b.p.closed ? 0 : 1); });
    var totalPaid = state.payments.filter(function (x) { return x.memberId === id; }).reduce(function (a, x) { return a + x.amount; }, 0);
    var totalUnpaid = 0;
    var passHtml = mp.map(function (x) {
      var p = x.p, st = x.st; totalUnpaid += p.closed ? 0 : st.unpaid;
      return '<div class="mini-pass"><div class="pass-line-top"><b>' + esc(p.title) + '</b><span>' + statusPill(st.status) + ' <span class="pill neutral">' + HC.kindLabel(p.kind) + '</span></span></div>' +
        '<div class="pass-line-sub">' + passBar(p, st) + '<span class="nowrap">' + (p.kind === 'count' ? '잔여 ' + st.remaining + '/' + p.totalCount + '회' : 'D-' + st.daysLeft) + '</span></div>' +
        '<div class="tiny muted">' + HC.fmtDate(p.start) + ' 시작 · ' + HC.fmtDate(st.expiry) + ' 만료 · 결제 ' + HC.won(st.paid) + (st.unpaid ? ' · <b style="color:var(--red)">미수 ' + HC.won(st.unpaid) + '</b>' : '') + '</div>' +
        '<div class="btn-row" style="margin-top:4px">' + (!p.closed && st.unpaid > 0 ? '<button class="btn xs" type="button" data-act="pay-pass" data-id="' + esc(p.id) + '">결제 추가</button>' : '') + '<button class="btn xs" type="button" data-act="edit-pass" data-id="' + esc(p.id) + '">' + IC.edit + ' 수정</button>' + (!p.closed ? '<button class="btn xs" type="button" data-act="refund-pass" data-id="' + esc(p.id) + '">환불 계산</button>' : '') + '</div></div>';
    }).join('');
    var sess = state.sessions.filter(function (s) { return s.memberId === id; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 8);
    var stLabel = { active: '이용 중', paused: '일시정지', ended: '종료' }[m.status] || m.status;
    var body = '<div class="detail-top"><span class="avatar ' + avatarCls(m.id) + '" style="width:46px;height:46px;font-size:17px">' + esc(initials(m.name)) + '</span>' +
      '<div style="min-width:0"><div class="mem-name" style="font-size:17px">' + esc(m.name) + ' <span class="pill ' + (m.status === 'active' ? 'green' : m.status === 'ended' ? 'neutral' : 'warn') + '">' + stLabel + '</span></div><div class="mem-meta">' + esc(m.phone || '연락처 없음') + ' · ' + HC.fmtDate(m.joinedAt) + ' 등록</div></div></div>' +
      (m.memo ? '<div class="detail-memo"><b>메모</b><br/>' + nl2br(m.memo) + '</div>' : '') +
      '<dl class="kv"><dt>총 결제액</dt><dd>' + HC.won(totalPaid) + '</dd><dt>미수금</dt><dd>' + (totalUnpaid ? '<span style="color:var(--red)">' + HC.won(totalUnpaid) + '</span>' : '없음') + '</dd><dt>최근 출석</dt><dd>' + (sess[0] ? HC.fmtDate(sess[0].date, 'mdw') + ' · ' + HC.sessionLabel(sess[0].status) : '기록 없음') + '</dd></dl>' +
      '<div class="sub-head">수강권 ' + mp.length + '개</div>' + (passHtml || '<p class="rule-note">발급한 수강권이 없습니다.</p>') +
      '<div class="sub-head">최근 출석</div>' + (sess.length ? '<div class="rule-note">' + sess.map(function (s) { var p = passById(s.passId); return HC.fmtDate(s.date, 'md') + ' · ' + HC.sessionLabel(s.status) + (s.deduct ? '(−' + s.deduct + ')' : '') + ' · ' + esc(p ? p.title : '') + (s.memo ? ' · ' + esc(s.memo) : ''); }).join('<br/>') + '</div>' : '<p class="rule-note">출석 기록이 없습니다.</p>');
    var foot = '<button class="btn danger" type="button" data-act="del-member" data-id="' + esc(m.id) + '">' + IC.trash + ' 삭제</button><span style="flex:1"></span>' +
      '<button class="btn" type="button" data-act="copy-notice" data-id="' + esc(m.id) + '">' + IC.copy + ' 카톡 문구 복사</button>' +
      '<button class="btn" type="button" data-act="share-member" data-id="' + esc(m.id) + '">' + IC.share + ' 공유</button>' +
      '<button class="btn" type="button" data-act="print-notice" data-id="' + esc(m.id) + '">' + IC.print + ' 안내문 인쇄</button>' +
      '<button class="btn" type="button" data-act="edit-member" data-id="' + esc(m.id) + '">' + IC.edit + ' 수정</button>' +
      '<button class="btn primary" type="button" data-act="add-pass-for" data-id="' + esc(m.id) + '">' + IC.plus + ' 수강권 발급</button>';
    openModal({ title: '회원 상세', size: 'lg', body: body, foot: foot });
  }

  /* 회원 폼 */
  function openMemberForm(id) {
    var m = id ? memberById(id) : null;
    var body = '<form id="member-form" novalidate><div class="form-grid">' +
      '<div class="field span2"><label for="mf-name">이름 *</label><input id="mf-name" type="text" maxlength="30" value="' + esc(m ? m.name : '') + '" placeholder="예: 오세린" autocomplete="off" /><span class="err-msg">이름을 입력해 주세요.</span></div>' +
      '<div class="field"><label for="mf-phone">연락처</label><input id="mf-phone" type="tel" maxlength="20" value="' + esc(m ? m.phone : '') + '" placeholder="010-0000-0000" /></div>' +
      '<div class="field"><label for="mf-status">상태</label><select id="mf-status">' + [['active', '이용 중'], ['paused', '일시정지'], ['ended', '종료']].map(function (s) { return '<option value="' + s[0] + '"' + (m && m.status === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field span2"><label for="mf-memo">메모 (건강·주의사항)</label><textarea id="mf-memo" maxlength="500" placeholder="예: 허리 디스크, 임신 주수, 수술 이력, 선호 시간대">' + esc(m ? m.memo : '') + '</textarea><span class="hint">민감한 내용도 서버로 보내지 않고 이 브라우저에만 저장됩니다.</span></div>' +
      '</div></form>';
    openModal({
      title: m ? '회원 수정' : '회원 추가', sub: m ? '' : '무료판은 회원 3명까지 등록할 수 있습니다.', body: body,
      foot: '<button class="btn" type="button" data-act="close-modal">취소</button><button class="btn primary" type="button" data-act="save-member" data-id="' + (m ? esc(m.id) : '') + '">' + (m ? '저장' : '회원 등록') + '</button>',
      onMount: function (root) {
        root.querySelector('#member-form').addEventListener('submit', function (e) { e.preventDefault(); saveMember(m ? m.id : null); });
      }
    });
  }
  function saveMember(id) {
    var nameEl = document.getElementById('mf-name');
    var name = (nameEl.value || '').trim();
    var wrap = nameEl.closest('.field');
    if (!name) { wrap.classList.add('err'); nameEl.focus(); return; }
    wrap.classList.remove('err');
    var phone = (document.getElementById('mf-phone').value || '').trim();
    var status = document.getElementById('mf-status').value;
    var memo = (document.getElementById('mf-memo').value || '').trim();
    if (id) {
      var m = memberById(id); if (!m) return;
      m.name = name; m.phone = phone; m.status = status; m.memo = memo;
      save(); closeModal(); render(); toast('회원 정보를 저장했습니다.');
    } else {
      if (!isPro() && ownCount('members') >= HC.LIMITS.members) { closeModal(); paywall('무료판은 새 회원을 3명까지 등록할 수 있어요.'); return; }
      state.members.push({ id: HC.id('m'), name: name, phone: phone, status: status, memo: memo, joinedAt: today(), createdAt: today() });
      state.meta.checklist.member = true; save(); closeModal(); render(); toast(name + ' 회원을 등록했습니다.');
    }
  }

  /* 수강권 폼 */
  var PRESETS = [
    { key: '', label: '직접 입력' },
    { key: 'p10', label: '1:1 필라테스 10회 · 550,000원', title: '1:1 필라테스 10회', kind: 'count', totalCount: 10, price: 550000, months: 3 },
    { key: 'p20', label: '1:1 필라테스 20회 · 1,000,000원', title: '1:1 필라테스 20회', kind: 'count', totalCount: 20, price: 1000000, months: 5 },
    { key: 'duet', label: '듀엣 필라테스 10회 · 350,000원', title: '듀엣 필라테스 10회', kind: 'count', totalCount: 10, price: 350000, months: 3 },
    { key: 'grp', label: '그룹 5:1 필라테스 20회 · 400,000원', title: '그룹 5:1 필라테스 20회', kind: 'count', totalCount: 20, price: 400000, months: 4 },
    { key: 'pt', label: 'PT 10회 · 600,000원', title: 'PT 10회', kind: 'count', totalCount: 10, price: 600000, months: 2 },
    { key: 'per3', label: '기간제 3개월 무제한 · 550,000원', title: '기간제 3개월 무제한', kind: 'period', totalCount: null, price: 550000, months: 3 }
  ];
  function openPassForm(id, presetMemberId) {
    if (!state.members.length) { toast('먼저 회원을 등록해 주세요.', true); location.hash = '#/members'; return; }
    var p = id ? passById(id) : null;
    var opts = state.members.filter(function (m) { return m.status !== 'ended' || (p && p.memberId === m.id); }).map(function (m) {
      return '<option value="' + esc(m.id) + '"' + ((p && p.memberId === m.id) || (!p && presetMemberId === m.id) ? ' selected' : '') + '>' + esc(m.name) + '</option>';
    }).join('');
    var start = p ? p.start : today();
    var end = p ? p.end : HC.addMonths(today(), Number(state.settings.defaultValidityMonths) || 3);
    var body = '<div class="form-grid">' +
      '<div class="field"><label for="pf-member">회원 *</label><select id="pf-member">' + opts + '</select></div>' +
      '<div class="field"><label for="pf-preset">상품 빠른 입력</label><select id="pf-preset">' + PRESETS.map(function (x) { return '<option value="' + x.key + '">' + esc(x.label) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field span2"><label>구분</label><div class="seg wide"><button type="button" id="pf-k-count" class="' + (!p || p.kind === 'count' ? 'on' : '') + '" data-kind="count">횟수제 (10회·20회)</button><button type="button" id="pf-k-period" class="' + (p && p.kind === 'period' ? 'on' : '') + '" data-kind="period">기간제 (3개월 등)</button></div></div>' +
      '<div class="field span2"><label for="pf-title">수강권 이름 *</label><input id="pf-title" type="text" maxlength="50" value="' + esc(p ? p.title : '') + '" placeholder="예: 1:1 필라테스 10회" /><span class="err-msg">이름을 입력해 주세요.</span></div>' +
      '<div class="field" id="pf-count-wrap"><label for="pf-count">총 횟수 *</label><input id="pf-count" type="number" min="1" max="200" step="1" value="' + (p && p.kind === 'count' ? p.totalCount : 10) + '" /></div>' +
      '<div class="field"><label for="pf-price">결제금액 (원) *</label><input id="pf-price" type="number" min="0" step="1000" value="' + (p ? p.price : 550000) + '" /></div>' +
      '<div class="field"><label for="pf-start">시작일</label><input id="pf-start" type="date" value="' + start + '" /></div>' +
      '<div class="field"><label for="pf-end">만료일</label><input id="pf-end" type="date" value="' + end + '" /><span class="hint" id="pf-end-hint"></span></div>' +
      '<div class="field span2"><label>만료일 빠른 선택</label><div class="chips" id="pf-months">' + [2, 3, 4, 5, 6].map(function (n) { return '<button class="chip" type="button" data-months="' + n + '">' + n + '개월</button>'; }).join('') + '</div></div>' +
      '<div class="field"><label for="pf-hold">홀딩 일수 (만료 연장)</label><input id="pf-hold" type="number" min="0" max="365" step="1" value="' + (p ? (p.holdDays || 0) : 0) + '" /></div>' +
      '<div class="field"><label for="pf-memo">메모</label><input id="pf-memo" type="text" maxlength="80" value="' + esc(p ? p.note || '' : '') + '" placeholder="선택" /></div>' +
      (p ? '' : '<div class="field"><label for="pf-paid">결제한 금액</label><input id="pf-paid" type="number" min="0" step="1000" value="550000" /><span class="hint">덜 받았으면 실제 받은 만큼만 넣으세요. 차액은 미수금으로 표시됩니다.</span></div>' +
        '<div class="field"><label for="pf-method">결제 수단</label><select id="pf-method"><option value="card">카드</option><option value="bank">계좌이체</option><option value="cash">현금</option><option value="other">기타</option></select></div>') +
      '</div>';
    openModal({
      title: p ? '수강권 수정' : '수강권 발급', sub: p ? '결제 내역은 결제 추가로 따로 관리합니다.' : '결제금액과 시작일만 넣으면 잔여 회차·만료·미수금을 자동으로 셉니다.', size: 'lg', body: body,
      foot: '<button class="btn" type="button" data-act="close-modal">취소</button><button class="btn primary" type="button" data-act="save-pass" data-id="' + (p ? esc(p.id) : '') + '">' + (p ? '저장' : '수강권 발급') + '</button>',
      onMount: function (root) {
        var kind = p ? p.kind : 'count';
        var $ = function (s) { return root.querySelector(s); };
        var setKind = function (k) {
          kind = k;
          $('#pf-k-count').classList.toggle('on', k === 'count');
          $('#pf-k-period').classList.toggle('on', k === 'period');
          $('#pf-count-wrap').style.display = k === 'count' ? '' : 'none';
        };
        $('#pf-k-count').addEventListener('click', function () { setKind('count'); });
        $('#pf-k-period').addEventListener('click', function () { setKind('period'); });
        $('#pf-preset').addEventListener('change', function () {
          var pr = PRESETS.filter(function (x) { return x.key === this.value; }.bind(this))[0];
          if (!pr || !pr.key) return;
          setKind(pr.kind);
          $('#pf-title').value = pr.title;
          $('#pf-price').value = pr.price;
          $('#pf-count').value = pr.totalCount || 10;
          var sn = $('#pf-start').value || today();
          $('#pf-end').value = HC.addMonths(sn, pr.months);
          var paid = $('#pf-paid'); if (paid) paid.value = pr.price;
        });
        root.querySelectorAll('#pf-months [data-months]').forEach(function (b) {
          b.addEventListener('click', function () {
            var sn = $('#pf-start').value || today();
            $('#pf-end').value = HC.addMonths(sn, Number(b.getAttribute('data-months')));
          });
        });
        $('#pf-price').addEventListener('input', function () {
          var paid = $('#pf-paid'); if (paid && !paid.dataset.touched) paid.value = this.value;
        });
        var paidEl = $('#pf-paid');
        if (paidEl) paidEl.addEventListener('input', function () { this.dataset.touched = '1'; });
        setKind(kind);
        var updateHint = function () { $('#pf-end-hint').textContent = '만료일까지 ' + HC.daysBetween($('#pf-start').value, $('#pf-end').value) + '일'; };
        $('#pf-start').addEventListener('change', function () { if (!$('#pf-end').value) $('#pf-end').value = HC.addMonths(this.value, 3); updateHint(); });
        $('#pf-end').addEventListener('change', updateHint);
        updateHint();
      }
    });
  }
  function savePass(id) {
    var $ = function (s) { return document.getElementById(s); };
    var memberId = $('pf-member').value;
    var kind = $('pf-k-period').classList.contains('on') ? 'period' : 'count';
    var titleEl = $('pf-title'); var title = titleEl.value.trim();
    var titleWrap = titleEl.closest('.field');
    if (!title) { titleWrap.classList.add('err'); titleEl.focus(); return; }
    titleWrap.classList.remove('err');
    var price = Math.max(0, HC.parseNum($('pf-price').value));
    var totalCount = kind === 'count' ? Math.max(1, Math.round(Number($('pf-count').value) || 0)) : null;
    var start = $('pf-start').value || today();
    var end = $('pf-end').value || HC.addMonths(start, 3);
    if (HC.daysBetween(start, end) < 0) { toast('만료일이 시작일보다 빠릅니다.', true); return; }
    var holdDays = Math.max(0, Math.round(Number($('pf-hold').value) || 0));
    var note = ($('pf-memo').value || '').trim();
    if (id) {
      var p = passById(id); if (!p) return;
      p.memberId = memberId; p.kind = kind; p.title = title; p.totalCount = totalCount; p.price = price;
      p.start = start; p.end = end; p.holdDays = holdDays; p.note = note;
      save(); closeModal(); render(); toast('수강권을 저장했습니다.');
      return;
    }
    if (!isPro() && ownCount('passes') >= HC.LIMITS.passes) { closeModal(); paywall('무료판은 새 수강권을 3개까지 발급할 수 있어요.'); return; }
    var np = { id: HC.id('p'), memberId: memberId, kind: kind, title: title, totalCount: totalCount, price: price, start: start, end: end, holdDays: holdDays, closed: false, note: note, createdAt: today() };
    state.passes.push(np);
    var paidAmt = Math.min(price, Math.max(0, HC.parseNum($('pf-paid') ? $('pf-paid').value : price)));
    if (paidAmt > 0) {
      state.payments.push({ id: HC.id('pay'), passId: np.id, memberId: memberId, date: today(), amount: paidAmt, method: $('pf-method') ? $('pf-method').value : 'card', memo: '' });
    }
    state.meta.checklist.pass = true;
    save(); closeModal(); render(); toast('수강권을 발급했습니다.' + (paidAmt < price ? ' 미수금 ' + HC.won(price - paidAmt) + '이 표시됩니다.' : ''));
  }

  /* 결제 추가 */
  function openPaymentForm(passId) {
    var p = passById(passId); if (!p) return;
    var st = HC.passStat(p, ctx()); var m = memberById(p.memberId);
    var body = '<div class="info-box">' + IC.wallet + '<span><b>' + esc(m ? m.name : '') + ' · ' + esc(p.title) + '</b><br/>결제금액 ' + HC.won(p.price) + ' · 결제 ' + HC.won(st.paid) + ' · 미수 <b>' + HC.won(st.unpaid) + '</b></span></div>' +
      '<div class="form-grid"><div class="field"><label for="pay-amount">받은 금액 (원)</label><input id="pay-amount" type="number" min="1" step="1000" value="' + (st.unpaid || p.price) + '" /></div>' +
      '<div class="field"><label for="pay-method">결제 수단</label><select id="pay-method"><option value="card">카드</option><option value="bank">계좌이체</option><option value="cash">현금</option><option value="other">기타</option></select></div>' +
      '<div class="field"><label for="pay-date">결제일</label><input id="pay-date" type="date" value="' + today() + '" /></div>' +
      '<div class="field"><label for="pay-memo">메모</label><input id="pay-memo" type="text" maxlength="60" placeholder="선택" /></div></div>';
    openModal({
      title: '결제 추가', size: 'sm', body: body,
      foot: '<button class="btn" type="button" data-act="close-modal">취소</button><button class="btn primary" type="button" data-act="save-payment" data-id="' + esc(p.id) + '">결제 기록</button>'
    });
  }
  function savePayment(passId) {
    var p = passById(passId); if (!p) return;
    var amount = HC.parseNum(document.getElementById('pay-amount').value);
    if (amount <= 0) { toast('받은 금액을 입력해 주세요.', true); return; }
    state.payments.push({ id: HC.id('pay'), passId: p.id, memberId: p.memberId, date: document.getElementById('pay-date').value || today(), amount: amount, method: document.getElementById('pay-method').value, memo: (document.getElementById('pay-memo').value || '').trim() });
    save(); closeModal(); render(); toast(HC.won(amount) + ' 결제를 기록했습니다.');
  }

  /* 안내문 문구 */
  function noticeCopyText(memberId) {
    var m = memberById(memberId); if (!m) return '';
    var list = openPassesOfMember(memberId, ctx());
    var lines = ['[' + (state.studio.name || '스튜디오') + '] ' + m.name + '님 수강권 안내', ''];
    if (list.length) {
      list.forEach(function (x) {
        var p = x.p, st = x.st;
        lines.push('· ' + p.title + ': ' + (p.kind === 'count' ? '잔여 ' + st.remaining + '/' + p.totalCount + '회' : '남은 기간 ' + Math.max(0, st.daysLeft) + '일') + ' · 만료 ' + HC.fmtDate(st.expiry) + (st.status === 'expiring' ? ' (만료 임박)' : ''));
      });
      lines.push('', '남은 횟수와 만료일을 안내드립니다. 연장·재등록이 필요하시면 편하게 연락 주세요.');
    } else {
      lines.push('현재 이용 중인 수강권이 없습니다. 새 수강권 등록은 편하게 문의해 주세요.');
    }
    if (state.studio.phone) lines.push('', '문의: ' + state.studio.phone);
    if (state.studio.account) lines.push('입금 계좌: ' + state.studio.account);
    return lines.join('\n');
  }
  function copyText(text, okMsg) {
    var done = function () { toast(okMsg || '복사했습니다.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
  }

  /* 환불 처리 */
  function openRefundProcess() {
    var r = currentRefund(); if (!r) return;
    var body = '<div class="info-box">' + IC.alert + '<span><b>' + esc(r.member.name) + ' · ' + esc(r.pass.title) + '</b><br/>환급액 <b>' + HC.won(r.amount) + '</b> · 사유 ' + HC.reasonLabel(r.reason) + (r.started ? ' · 이용 시작 후' : ' · 이용 시작 전') + '</span></div>' +
      '<div class="form-grid"><div class="field"><label for="rpx-date">환불일</label><input id="rpx-date" type="date" value="' + today() + '" /></div>' +
      '<div class="field"><label for="rpx-method">환불 수단</label><select id="rpx-method"><option value="bank">계좌이체</option><option value="card">카드 취소</option><option value="cash">현금</option><option value="other">기타</option></select></div>' +
      '<div class="field span2"><label for="rpx-memo">메모</label><input id="rpx-memo" type="text" maxlength="80" value="' + esc(HC.reasonLabel(r.reason)) + '" /></div></div>' +
      '<p class="rule-note">처리하면 수강권이 종료되고 환불 기록이 남습니다. 이 기록은 지우지 않고 보관합니다.</p>';
    openModal({
      title: '환불 처리 확인', size: 'sm', body: body,
      foot: '<button class="btn" type="button" data-act="close-modal">취소</button><button class="btn primary" type="button" data-act="confirm-refund">환불 처리하고 종료</button>',
      onMount: function (root) { window.__hoechaPendingRefund = r; }
    });
  }
  function confirmRefund() {
    var r = window.__hoechaPendingRefund; if (!r) return;
    var p = passById(r.pass.id); if (!p) return;
    var rf = {
      id: HC.id('rf'), passId: p.id, memberId: p.memberId, date: document.getElementById('rpx-date').value || today(),
      reason: r.reason, started: r.started, price: r.price, usedPortion: r.usedPortion, penalty: r.penalty, amount: r.amount,
      usedCount: r.usedCount, totalCount: r.totalCount, elapsedDays: r.elapsedDays, totalDays: r.totalDays,
      kind: r.kind, penaltyRate: r.penaltyRate, method: document.getElementById('rpx-method').value, memo: (document.getElementById('rpx-memo').value || '').trim()
    };
    state.refunds.push(rf);
    p.closed = true;
    ui.refundPass = null; ui.refundUsed = null; ui.refundDays = null; ui.refundStarted = null; ui.refundReason = 'member';
    save(); closeModal(); render();
    toast(r.member.name + ' 환불 ' + HC.won(r.amount) + '을 기록하고 수강권을 종료했습니다.');
  }

  /* CSV 내보내기 */
  function csvFor(kind) {
    var c = ctx();
    if (kind === 'members') {
      var rows = [['회원ID', '이름', '연락처', '상태', '등록일', '메모']];
      state.members.forEach(function (m) { rows.push([m.id, m.name, m.phone, { active: '이용 중', paused: '일시정지', ended: '종료' }[m.status] || m.status, m.joinedAt, m.memo]); });
      return HC.toCSV(rows);
    }
    if (kind === 'passes') {
      var rows2 = [['수강권ID', '회원', '상품', '구분', '총횟수', '결제금액', '결제액', '미수금', '시작일', '만료일', '홀딩일', '사용', '잔여', '상태', '종료']];
      state.passes.forEach(function (p) { var m = memberById(p.memberId), st = HC.passStat(p, c); rows2.push([p.id, m ? m.name : '', p.title, HC.kindLabel(p.kind), p.totalCount || '', p.price, st.paid, st.unpaid, p.start, p.end, p.holdDays || 0, st.used, st.remaining == null ? '' : st.remaining, HC.statusLabel(st.status), p.closed ? 'Y' : 'N']); });
      return HC.toCSV(rows2);
    }
    if (kind === 'sessions') {
      var rows3 = [['일자', '회원', '수강권', '상태', '차감', '메모']];
      state.sessions.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(function (s) { var m = memberById(s.memberId), p = passById(s.passId); rows3.push([s.date, m ? m.name : '', p ? p.title : '', HC.sessionLabel(s.status), s.deduct, s.memo]); });
      return HC.toCSV(rows3);
    }
    if (kind === 'payments') {
      var rows4 = [['결제일', '회원', '수강권', '수단', '금액', '메모']];
      state.payments.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(function (x) { var m = memberById(x.memberId), p = passById(x.passId); rows4.push([x.date, m ? m.name : '', p ? p.title : '', HC.methodLabel(x.method), x.amount, x.memo]); });
      return HC.toCSV(rows4);
    }
    if (kind === 'refunds') {
      var rows5 = [['환불일', '회원', '수강권', '사유', '이용료', '이용대금', '위약금', '환급액', '수단', '메모']];
      state.refunds.forEach(function (rf) { var m = memberById(rf.memberId), p = passById(rf.passId); rows5.push([rf.date, m ? m.name : '', p ? p.title : '', HC.reasonLabel(rf.reason), rf.price, rf.usedPortion, rf.penalty, rf.amount, HC.methodLabel(rf.method), rf.memo]); });
      return HC.toCSV(rows5);
    }
    return '';
  }
  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); document.body.removeChild(a); }, 500);
  }

  /* =========================================================
   *  온보딩
   * ========================================================= */
  var onb = { step: 1, studio: { name: '', owner: '', phone: '', account: '' }, choice: 'sample' };
  function showOnboarding() {
    onb = { step: 1, studio: { name: '', owner: '', phone: '', account: '' }, choice: 'sample' };
    renderOnb();
  }
  function renderOnb() {
    var root = document.getElementById('onboard-root');
    var body = '';
    if (onb.step === 1) {
      body = '<div class="onb-top"><small>HOECHA · LOCAL LEDGER</small><h2>수강권·출결·환불·정산을<br/>한 장부로, 브라우저 안에서.</h2><p>필라테스·PT·요가 1인 강사와 소형 스튜디오를 위한 장부입니다. 회원 이름과 건강 메모는 서버로 보내지 않고 이 브라우저에만 저장됩니다.</p></div>' +
        '<div class="onb-body"><div class="onb-feats">' +
        '<div class="onb-feat"><i>1</i><span><b>수강권 잔여·만료·미수금 자동 계산</b><br/>횟수제·기간제, 홀딩, 노쇼 차감까지.</span></div>' +
        '<div class="onb-feat"><i>2</i><span><b>공정위 요가·필라테스 표준약관 기준 환불 정산</b><br/>실결제금액·위약금 10% 산식과 인쇄용 정산서.</span></div>' +
        '<div class="onb-feat"><i>3</i><span><b>월 정산 리포트·안내문 A4 인쇄</b><br/>PDF 저장, JSON 백업·복원.</span></div>' +
        '<div class="onb-feat"><i>4</i><span><b>회원가입 없음 · 서버 전송 0</b><br/>인터넷이 끊겨도 기록은 내 컴퓨터에.</span></div>' +
        '</div><div class="onb-foot"><div class="onb-dots"><i class="on"></i><i></i><i></i></div><button class="btn primary" type="button" id="onb-next">시작하기</button></div></div>';
    } else if (onb.step === 2) {
      body = '<div class="onb-top"><small>1 / 2 · 스튜디오 정보</small><h2>문서에 들어갈 이름을<br/>알려 주세요.</h2><p>인쇄 문서 머리글과 회원 안내문에 쓰입니다. 나중에 [백업·설정]에서 바꿀 수 있어요.</p></div>' +
        '<div class="onb-body"><div class="form-grid">' +
        '<div class="field"><label for="onb-name">스튜디오 이름</label><input id="onb-name" type="text" maxlength="40" value="' + esc(onb.studio.name) + '" placeholder="예: 바른결 필라테스" /></div>' +
        '<div class="field"><label for="onb-owner">대표 이름</label><input id="onb-owner" type="text" maxlength="30" value="' + esc(onb.studio.owner) + '" placeholder="예: 김하연" /></div>' +
        '<div class="field"><label for="onb-phone">연락처</label><input id="onb-phone" type="tel" maxlength="30" value="' + esc(onb.studio.phone) + '" placeholder="선택" /></div>' +
        '<div class="field"><label for="onb-account">입금 계좌</label><input id="onb-account" type="text" maxlength="80" value="' + esc(onb.studio.account) + '" placeholder="선택" /></div>' +
        '</div><div class="onb-foot"><div class="onb-dots"><i></i><i class="on"></i><i></i></div><div class="btn-row"><button class="btn ghost" type="button" id="onb-back">이전</button><button class="btn primary" type="button" id="onb-next">다음</button></div></div></div>';
    } else {
      body = '<div class="onb-top"><small>2 / 2 · 시작 방식</small><h2>어떻게 시작할까요?</h2><p>샘플은 가상의 스튜디오와 회원 12명으로 만든 예시입니다. 언제든 [백업·설정]에서 빈 장부로 바꿀 수 있어요.</p></div>' +
        '<div class="onb-body"><div class="choice-grid">' +
        '<button type="button" class="choice' + (onb.choice === 'sample' ? ' sel' : '') + '" data-onb-choice="sample"><b>샘플로 먼저 둘러보기</b><span>만료 임박·미수금·환불·휴면 사례가 들어 있어 화면을 바로 이해할 수 있어요.</span></button>' +
        '<button type="button" class="choice' + (onb.choice === 'blank' ? ' sel' : '') + '" data-onb-choice="blank"><b>빈 장부로 시작</b><span>내 회원과 수강권만 넣습니다. 무료판은 회원 3명·수강권 3개·출결 20건까지.</span></button>' +
        '</div><div class="onb-foot"><div class="onb-dots"><i></i><i></i><i class="on"></i></div><div class="btn-row"><button class="btn ghost" type="button" id="onb-back">이전</button><button class="btn primary" type="button" id="onb-next">장부 열기</button></div></div></div>';
    }
    root.innerHTML = '<div class="onb-ov"><div class="onb" role="dialog" aria-modal="true" aria-label="회차지기 시작하기">' + body + '</div></div>';
    var nx = document.getElementById('onb-next'), bk = document.getElementById('onb-back');
    if (nx) nx.addEventListener('click', onbNext);
    if (bk) bk.addEventListener('click', function () { onb.step = Math.max(1, onb.step - 1); renderOnb(); });
    root.querySelectorAll('[data-onb-choice]').forEach(function (b) { b.addEventListener('click', function () { onb.choice = b.getAttribute('data-onb-choice'); renderOnb(); }); });
    var first = root.querySelector('input'); if (first) setTimeout(function () { first.focus(); }, 40);
  }
  function onbNext() {
    if (onb.step === 2) {
      onb.studio.name = (document.getElementById('onb-name').value || '').trim();
      onb.studio.owner = (document.getElementById('onb-owner').value || '').trim();
      onb.studio.phone = (document.getElementById('onb-phone').value || '').trim();
      onb.studio.account = (document.getElementById('onb-account').value || '').trim();
    }
    if (onb.step < 3) { onb.step++; renderOnb(); return; }
    /* 완료 */
    var keep = onb.studio;
    if (onb.choice === 'sample') {
      var s = window.HoechaSample.build(today());
      s.studio.name = keep.name || s.studio.name;
      s.studio.owner = keep.owner || s.studio.owner;
      s.studio.phone = keep.phone || s.studio.phone;
      s.studio.account = keep.account || s.studio.account;
      s.license = state.license;
      state = HC.normalize(s);
    } else {
      var blank = HC.emptyState();
      blank.studio = { name: keep.name || '', owner: keep.owner || '', phone: keep.phone || '', account: keep.account || '', memo: '' };
      blank.license = state.license;
      blank.settings = state.settings;
      state = blank;
    }
    state.meta.firstRun = false;
    state.meta.createdAt = state.meta.createdAt || new Date().toISOString();
    save();
    document.getElementById('onboard-root').innerHTML = '';
    render();
    if (pendingDeep) { var pp = pendingDeep; pendingDeep = null; applyDeepLink(pp); }
    toast(onb.choice === 'sample' ? '샘플 자료를 불러왔습니다. 자유롭게 눌러 보세요.' : '빈 장부를 열었습니다. 첫 회원을 등록해 보세요.');
  }

  /* =========================================================
   *  렌더 & 이벤트
   * ========================================================= */
  function render() {
    var v = document.getElementById('view');
    var fn = { home: viewHome, members: viewMembers, passes: viewPasses, attendance: viewAttendance, refund: viewRefund, reports: viewReports, data: viewData }[ui.route] || viewHome;
    v.innerHTML = fn();
    setTitle();
    updateChrome();
  }

  function go(route) {
    if (ui.route === route) { render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    location.hash = '#/' + route;
  }

  function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('scrim').hidden = true;
  }
  function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('scrim').hidden = false;
  }

  /* 전역 클릭 위임 */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');

    switch (act) {
      /* 공통 */
      case 'close-modal': closeModal(); break;
      case 'open-license': openLicense(); break;
      case 'save-license': applyLicense(); break;
      case 'remove-license':
        state.license = null; save(); closeModal(); render(); toast('이 브라우저에서 Pro를 해제했습니다.'); break;
      case 'load-sample':
        openConfirm({
          title: '샘플 자료를 불러올까요?', danger: false, ok: '샘플 불러오기',
          body: '지금 있는 회원·수강권·출결·결제 기록이 <b>가상 샘플 자료로 덮어써집니다</b>. 스튜디오 정보와 라이선스는 유지됩니다. 먼저 JSON 백업을 받아 두길 권합니다.',
          onOk: function () {
            var s = window.HoechaSample.build(today());
            if (state.studio.name) { s.studio.name = state.studio.name; s.studio.owner = state.studio.owner || s.studio.owner; s.studio.phone = state.studio.phone || s.studio.phone; s.studio.account = state.studio.account || s.studio.account; }
            s.license = state.license;
            state = HC.normalize(s); save(); render(); toast('샘플 자료를 불러왔습니다.');
          }
        }); break;
      case 'wipe-data':
        openConfirm({
          title: '모든 기록을 지울까요?', danger: true, ok: '지우기',
          body: '회원·수강권·출결·결제·환불 기록이 모두 지워집니다. <b>되돌릴 수 없습니다.</b> 스튜디오 정보와 라이선스는 남습니다.',
          onOk: function () {
            var lic = state.license, studio = state.studio, settings = state.settings;
            state = HC.emptyState(); state.license = lic; state.studio = studio; state.settings = settings; state.meta.firstRun = false;
            save(); render(); toast('모든 기록을 지웠습니다.');
          }
        }); break;

      /* 홈 */
      case 'quick-att': {
        var passId = document.getElementById('q-pass').value;
        var date = document.getElementById('q-date').value || today();
        if (!passId) { toast('수강권을 먼저 고르세요.', true); break; }
        recordSession(passId, date, el.getAttribute('data-st'), '');
        break;
      }

      /* 회원 */
      case 'filter-members': ui.memberFilter = el.getAttribute('data-f'); render(); break;
      case 'add-member':
        if (!isPro() && ownCount('members') >= HC.LIMITS.members) { paywall('무료판은 새 회원을 3명까지 등록할 수 있어요.'); break; }
        openMemberForm(null); break;
      case 'open-member': openMember(id); break;
      case 'share-member': shareUrl(buildDeepLink(), '회차지기 · 회원 상세', '회차지기 — 회원 상세 화면'); break;
      case 'edit-member': openMemberForm(id); break;
      case 'del-member': {
        var mm = memberById(id); if (!mm) break;
        openConfirm({
          title: mm.name + ' 회원을 삭제할까요?', danger: true, ok: '삭제',
          body: '이 회원의 수강권·출결·결제·환불 기록이 함께 삭제됩니다. 되돌릴 수 없습니다. 보관이 필요하면 먼저 JSON 백업을 받으세요.',
          onOk: function () {
            state.members = state.members.filter(function (x) { return x.id !== id; });
            state.passes = state.passes.filter(function (x) { return x.memberId !== id; });
            state.sessions = state.sessions.filter(function (x) { return x.memberId !== id; });
            state.payments = state.payments.filter(function (x) { return x.memberId !== id; });
            state.refunds = state.refunds.filter(function (x) { return x.memberId !== id; });
            if (ui.attSel && !passById(ui.attSel)) ui.attSel = null;
            if (ui.refundPass && !passById(ui.refundPass)) ui.refundPass = null;
            if (ui.reportMember === id) ui.reportMember = null;
            save(); render(); toast(mm.name + ' 회원을 삭제했습니다.');
          }
        }); break;
      }
      case 'save-member': saveMember(id || null); break;
      case 'copy-notice': copyText(noticeCopyText(id), '카톡용 안내 문구를 복사했습니다.'); break;
      case 'print-notice': printDoc(docNotice(id)); break;

      /* 수강권 */
      case 'filter-passes': ui.passFilter = el.getAttribute('data-f'); render(); break;
      case 'add-pass': openPassForm(null, null); break;
      case 'add-pass-for': closeModal(); openPassForm(null, id); break;
      case 'edit-pass': openPassForm(id, null); break;
      case 'save-pass': savePass(id || null); break;
      case 'pay-pass': openPaymentForm(id); break;
      case 'save-payment': savePayment(id); break;
      case 'go-att':
        ui.attSel = id; closeModal(); location.hash = '#/attendance';
        if (ui.route === 'attendance') { render(); } break;
      case 'refund-pass':
        closeModal(); ui.refundPass = id; ui.refundUsed = null; ui.refundDays = null; ui.refundStarted = null; ui.refundReason = 'member';
        go('refund'); break;

      /* 출결 */
      case 'pick-att': ui.attSel = id; render(); break;
      case 'set-att-status': ui.attStatus = el.getAttribute('data-st'); render(); break;
      case 'log-att': {
        if (!ui.attSel) { toast('수강권을 먼저 고르세요.', true); break; }
        var memoEl = document.getElementById('att-memo');
        recordSession(ui.attSel, ui.attDate, ui.attStatus, memoEl ? memoEl.value.trim() : '');
        break;
      }
      case 'del-session': {
        var s = state.sessions.filter(function (x) { return x.id === id; })[0]; if (!s) break;
        state.sessions = state.sessions.filter(function (x) { return x.id !== id; });
        save(); render(); toast('출결 기록을 지웠습니다. 차감 회차가 되돌아갑니다.');
        break;
      }
      case 'att-prev': ui.attMonth = HC.prevMonth(ui.attMonth); render(); break;
      case 'att-next': ui.attMonth = HC.nextMonth(ui.attMonth); render(); break;

      /* 환불 */
      case 'rf-started': ui.refundStarted = el.getAttribute('data-v') === '1'; render(); break;
      case 'rf-reason': ui.refundReason = el.getAttribute('data-v'); render(); break;
      case 'rf-reset': ui.refundUsed = null; ui.refundDays = null; ui.refundStarted = null; ui.refundReason = 'member'; render(); break;
      case 'rf-print': { var rr = currentRefund(); if (rr) printDoc(docRefundCalc(rr)); break; }
      case 'rf-process': openRefundProcess(); break;
      case 'confirm-refund': confirmRefund(); break;
      case 'print-refund-doc': {
        var rf = state.refunds.filter(function (x) { return x.id === id; })[0]; if (rf) printDoc(docRefund(rf)); break;
      }

      /* 리포트 */
      case 'rep-kind': ui.reportKind = el.getAttribute('data-v'); render(); break;
      case 'rep-prev': ui.reportMonth = HC.prevMonth(ui.reportMonth); render(); break;
      case 'rep-next': ui.reportMonth = HC.nextMonth(ui.reportMonth); render(); break;
      case 'rep-print': printDoc(buildReportDoc(ui.reportKind)); break;

      /* 데이터 */
      case 'save-studio': saveStudio(); break;
      case 'save-rules': saveRules(); break;
      case 'export-json':
        download('hoecha-backup-' + today().replace(/-/g, '') + '.json', JSON.stringify(state, null, 2), 'application/json');
        toast('JSON 백업 파일을 내려받았습니다.'); break;
      case 'import-json': { var f = document.getElementById('import-file'); if (f) f.click(); break; }
      case 'export-csv':
        if (!isPro()) { paywall('CSV 내보내기는 Pro 기능입니다. JSON 백업은 무료로 언제든 받을 수 있어요.'); break; }
        download('hoecha-' + el.getAttribute('data-v') + '-' + today().replace(/-/g, '') + '.csv', csvFor(el.getAttribute('data-v')), 'text/csv;charset=utf-8');
        toast('CSV 파일을 내려받았습니다.'); break;
      default: break;
    }
  });

  /* 키보드 접근성: role=button 항목에서 Enter/Space */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.getElementById('modal-root').innerHTML) { closeModal(); return; }
      closeSidebar(); return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button' && e.target.hasAttribute('data-act')) {
      e.preventDefault(); e.target.click();
    }
  });

  /* 검색 입력·날짜 등 */
  document.addEventListener('input', function (e) {
    var t = e.target; var k = t.getAttribute && t.getAttribute('data-input');
    if (!k) return;
    if (k === 'member-q') { ui.memberQuery = t.value; rerenderPreserve('[data-input="member-q"]'); }
    else if (k === 'att-q') { ui.attQuery = t.value; rerenderPreserve('[data-input="att-q"]'); }
    else if (k === 'refund-used') { ui.refundUsed = t.value; updateRefundResult(); }
    else if (k === 'refund-days') { ui.refundDays = t.value; updateRefundResult(); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; var k = t.getAttribute && t.getAttribute('data-change');
    if (!k) return;
    if (k === 'refund-pass') { ui.refundPass = t.value; ui.refundUsed = null; ui.refundDays = null; ui.refundStarted = null; render(); }
    else if (k === 'report-member') { ui.reportMember = t.value; render(); }
    else if (k === 'import-file') { /* handled below */ }
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'import-file') handleImport(e.target);
  });

  function rerenderPreserve(sel) {
    var el = document.querySelector(sel); var pos = null;
    try { pos = el ? el.selectionStart : null; } catch (err) {}
    render();
    var n = document.querySelector(sel);
    if (n) { n.focus(); try { if (pos != null) n.setSelectionRange(pos, pos); } catch (err2) {} }
  }
  function updateRefundResult() {
    var r = currentRefund(); if (!r) return;
    var card = document.getElementById('refund-result-card');
    if (card) card.outerHTML = refundResultHTML(r);
  }

  function recordSession(passId, date, status, memo) {
    var p = passById(passId); if (!p) { toast('수강권을 찾을 수 없어요.', true); return; }
    var m = memberById(p.memberId);
    if (!isPro() && ownCount('sessions') >= HC.LIMITS.sessions) { paywall('무료판은 새 출결 기록을 20건까지 저장할 수 있어요.'); return; }
    if (p.closed) { toast('종료된 수강권에는 기록할 수 없어요.', true); return; }
    var c = ctx(); var before = HC.passStat(p, c);
    if (before.status === 'expired') { toast('만료된 수강권이에요. 수정에서 만료일을 늘리거나 새 수강권을 발급하세요.', true); return; }
    if (p.kind === 'count' && before.remaining <= 0 && status === 'present') { toast('남은 회차가 없어요. 재등록하거나 수강권을 추가하세요.', true); return; }
    var deduct = HC.sessionDeduct(status, p, state.settings);
    state.sessions.push({ id: HC.id('s'), passId: p.id, memberId: p.memberId, date: date, status: status, deduct: deduct, memo: memo || '' });
    state.meta.checklist.session = true;
    save();
    var after = HC.passStat(p, ctx());
    var tail = p.kind === 'count' ? ' · 잔여 ' + after.remaining + '회' : '';
    toast(m.name + ' · ' + HC.sessionLabel(status) + (deduct ? ' (−' + deduct + '회)' : ' (차감 없음)') + tail);
    if (ui.route === 'home') ui.attDate = date;
    render();
  }

  function saveStudio() {
    state.studio.name = (document.getElementById('st-name').value || '').trim();
    state.studio.owner = (document.getElementById('st-owner').value || '').trim();
    state.studio.phone = (document.getElementById('st-phone').value || '').trim();
    state.studio.account = (document.getElementById('st-account').value || '').trim();
    state.studio.memo = (document.getElementById('st-memo').value || '').trim();
    save(); updateChrome(); toast('스튜디오 정보를 저장했습니다.');
  }
  function saveRules() {
    var g = function (id, min, max, dflt) { var v = Number(document.getElementById(id).value); if (!isFinite(v)) v = dflt; return Math.max(min, Math.min(max, Math.round(v))); };
    state.settings.deductNoshow = g('set-noshow', 0, 5, 1);
    state.settings.deductCancelSame = g('set-csame', 0, 5, 1);
    state.settings.deductCancelBefore = g('set-cbefore', 0, 5, 0);
    state.settings.penaltyRate = g('set-penalty', 0, 30, 10);
    state.settings.expiryWarnDays = g('set-warn', 1, 60, 14);
    state.settings.lowRemainCount = g('set-low', 1, 10, 2);
    state.settings.dormantDays = g('set-dormant', 7, 120, 21);
    state.settings.defaultValidityMonths = g('set-validity', 1, 24, 3);
    save(); render(); toast('규칙을 저장했습니다.');
  }
  function handleImport(input) {
    var file = input.files && input.files[0]; if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var data;
      try { data = JSON.parse(String(reader.result)); } catch (e) { toast('JSON 파일을 읽을 수 없어요.', true); return; }
      if (!data || !Array.isArray(data.members) || !Array.isArray(data.passes)) { toast('회차지기 백업 파일이 아닙니다.', true); return; }
      openConfirm({
        title: '백업을 복원할까요?', ok: '복원', danger: false,
        body: '지금 기록을 백업 파일의 내용으로 덮어씁니다. 회원 ' + data.members.length + '명 · 수강권 ' + data.passes.length + '개. 먼저 현재 상태를 JSON으로 백업해 두세요.',
        onOk: function () {
          var s = HC.normalize(data);
          s.license = state.license || s.license;
          state = s; state.meta.firstRun = false; save(); render(); toast('백업을 복원했습니다.');
        }
      });
      input.value = '';
    };
    reader.readAsText(file);
  }

  /* 스크롤 그림자 */
  window.addEventListener('scroll', function () {
    var tb = document.querySelector('.topbar');
    if (tb) tb.classList.toggle('scrolled', window.scrollY > 4);
  }, { passive: true });

  /* ---------- 딥링크 · 공유 ----------
   * 화면 주소는 해시 라우트다: #/<route>?<param>=<value>
   *   #/members?member=<id>          회원 상세
   *   #/passes?pass=<id>             수강권 강조
   *   #/attendance?pass=<id>&date=YYYY-MM-DD
   *   #/refund?pass=<id>&reason=member|studio|misdescribed&started=0|1&used=N&days=N
   *   #/reports?month=YYYY-MM&kind=monthly|attendance
   */
  var pendingDeep = null;

  function parseHash() {
    var raw = (location.hash || '#/home').replace(/^#\/?/, '');
    var qi = raw.indexOf('?');
    var path = qi >= 0 ? raw.slice(0, qi) : raw;
    var query = qi >= 0 ? raw.slice(qi + 1) : '';
    var r = path.split('/')[0] || 'home';
    if (!PAGE_META[r]) r = 'home';
    var params = {};
    query.split('&').forEach(function (pair) {
      if (!pair) return;
      var i = pair.indexOf('=');
      var k = i >= 0 ? pair.slice(0, i) : pair;
      var v = i >= 0 ? pair.slice(i + 1) : '';
      try { k = decodeURIComponent(k); v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) {}
      params[k] = v;
    });
    return { route: r, params: params };
  }

  function applyDeepLink(p) {
    if (!p) return;
    var needRender = false;
    if (ui.route === 'members' && p.member) {
      if (memberById(p.member)) openMember(p.member);
      else toast('이 링크의 회원을 이 브라우저 장부에서 찾지 못했어요.', true);
    }
    if (ui.route === 'passes' && p.pass) {
      if (passById(p.pass)) { ui.deepPass = p.pass; needRender = true; }
      else toast('이 링크의 수강권을 이 브라우저 장부에서 찾지 못했어요.', true);
    }
    if (ui.route === 'attendance') {
      if (p.pass) {
        if (passById(p.pass)) { ui.attSel = p.pass; needRender = true; }
        else toast('이 링크의 수강권을 이 브라우저 장부에서 찾지 못했어요.', true);
      }
      if (/^\d{4}-\d{2}-\d{2}$/.test(p.date || '')) { ui.attDate = p.date; ui.attMonth = p.date.slice(0, 7); needRender = true; }
    }
    if (ui.route === 'refund') {
      if (p.pass && passById(p.pass)) {
        ui.refundPass = p.pass; ui.refundUsed = null; ui.refundDays = null; ui.refundStarted = null; ui.refundReason = 'member'; needRender = true;
      }
      if (p.reason === 'member' || p.reason === 'studio' || p.reason === 'misdescribed') { ui.refundReason = p.reason; needRender = true; }
      if (p.started === '0' || p.started === '1') { ui.refundStarted = p.started === '1'; needRender = true; }
      if (p.used != null && /^\d+$/.test(p.used)) { ui.refundUsed = Number(p.used); needRender = true; }
      if (p.days != null && /^\d+$/.test(p.days)) { ui.refundDays = Number(p.days); needRender = true; }
    }
    if (ui.route === 'reports') {
      if (/^\d{4}-\d{2}$/.test(p.month || '')) { ui.reportMonth = p.month; needRender = true; }
      if (p.kind === 'monthly' || p.kind === 'attendance') { ui.reportKind = p.kind; needRender = true; }
    }
    if (needRender) render();
    if (ui.route === 'passes' && ui.deepPass) {
      var rows = document.querySelectorAll('[data-pass-row]');
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].getAttribute('data-pass-row') === ui.deepPass) {
          rows[i].classList.add('deep-focus');
          if (rows[i].scrollIntoView) rows[i].scrollIntoView({ block: 'center' });
          break;
        }
      }
    }
  }

  function buildDeepLink() {
    var base = location.origin + location.pathname;
    var parts = [];
    function add(k, v) { if (v != null && v !== '') parts.push(k + '=' + encodeURIComponent(v)); }
    if (ui.route === 'members' && ui.openMemberId) add('member', ui.openMemberId);
    if (ui.route === 'passes' && ui.deepPass) add('pass', ui.deepPass);
    if (ui.route === 'attendance') {
      if (ui.attSel) add('pass', ui.attSel);
      if (ui.attDate && ui.attDate !== today()) add('date', ui.attDate);
    }
    if (ui.route === 'refund') {
      if (ui.refundPass) add('pass', ui.refundPass);
      if (ui.refundReason && ui.refundReason !== 'member') add('reason', ui.refundReason);
      if (ui.refundStarted != null) add('started', ui.refundStarted ? '1' : '0');
      if (ui.refundUsed != null) add('used', ui.refundUsed);
      if (ui.refundDays != null) add('days', ui.refundDays);
    }
    if (ui.route === 'reports') {
      if (ui.reportMonth) add('month', ui.reportMonth);
      if (ui.reportKind && ui.reportKind !== 'monthly') add('kind', ui.reportKind);
    }
    return base + '#/' + ui.route + (parts.length ? '?' + parts.join('&') : '');
  }

  function shareUrl(url, title, text) {
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).then(function () {}).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(url, '이 화면 링크를 복사했습니다.');
      });
      return;
    }
    copyText(url, '이 화면 링크를 복사했습니다.');
  }
  function shareCurrent() {
    var meta = PAGE_META[ui.route] || PAGE_META.home;
    shareUrl(buildDeepLink(), '회차지기 · ' + meta[0], '회차지기 — ' + meta[0] + ' 화면 (수강권·출결·환불·정산 로컬 장부)');
  }

  /* 프로토콜 핸들러(web+hoecha://…)·공유 대상(?url=…)으로 들어온 링크를 해시 라우트로 바꾼다. */
  function incomingHash() {
    var sp;
    try { sp = new URLSearchParams(location.search); } catch (e) { return null; }
    var raw = sp.get('link') || sp.get('url') || '';
    if (!raw) {
      var text = sp.get('text') || '';
      var tm = text.match(/https?:\/\/[^\s]+/);
      if (tm) raw = tm[0];
    }
    if (!raw) return null;
    var s = raw.replace(/^web[\s+]+hoecha:/i, 'web+hoecha:');
    var proto = s.match(/^web\+hoecha:\/*(.*)$/i);
    if (proto) {
      var rest = proto[1].replace(/^\/+/, '');
      return rest ? '#/' + rest : '#/home';
    }
    var hi = s.indexOf('#/');
    if (hi >= 0 && (/kmisuk9999-stack\.github\.io\/hoecha\//i.test(s) || hi === 0)) return s.slice(hi);
    return null;
  }

  /* 라우팅 */
  function onHashChange() {
    var parsed = parseHash();
    var r = parsed.route;
    var changed = r !== ui.route;
    ui.route = r;
    ui.deepPass = null;
    closeSidebar(); closeModal();
    render();
    applyDeepLink(parsed.params);
    if (changed) window.scrollTo({ top: 0 });
  }
  window.addEventListener('hashchange', onHashChange);

  /* 초기화 */
  function init() {
    var inc = incomingHash();
    if (inc) {
      try { history.replaceState(null, '', location.pathname + inc); } catch (e) { location.hash = inc.slice(1); }
    }
    state = load();
    var fresh = !state;
    if (fresh) state = HC.emptyState();
    /* 첫 화면: 해시 */
    var parsed0 = parseHash();
    ui.route = parsed0.route;
    document.getElementById('menu-btn').addEventListener('click', openSidebar);
    document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
    document.getElementById('scrim').addEventListener('click', closeSidebar);
    document.getElementById('share-btn').addEventListener('click', shareCurrent);
    document.getElementById('license-btn').addEventListener('click', function () { go('data'); setTimeout(openLicense, 60); });
    document.getElementById('plan-card').addEventListener('click', function () { go('data'); setTimeout(function () { if (!isPro()) openLicense(); }, 60); });
    render();
    if (fresh || state.meta.firstRun) {
      pendingDeep = parsed0.params;
      showOnboarding();
    } else {
      applyDeepLink(parsed0.params);
    }
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      window.addEventListener('load', function () { navigator.serviceWorker.register('./sw.js').catch(function () {}); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* 테스트/디버그용 노출 (읽기 전용 확인용) */
  window.__hoecha = {
    getState: function () { return state; },
    route: function () { return ui.route; },
    ui: ui,
    currentRefund: currentRefund,
    buildReportDoc: function (k) { return buildReportDoc(k || ui.reportKind); },
    deepLink: buildDeepLink,
    parseHash: parseHash
  };
})();
