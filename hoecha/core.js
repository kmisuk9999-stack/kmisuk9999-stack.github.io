/* 회차지기 Core — 순수 계산 로직. DOM을 건드리지 않는다.
 * 브라우저: window.HoechaCore / 테스트: test/run.html에서 그대로 로드.
 */
(function (global) {
  'use strict';

  var HC = {};

  /* ---------- 날짜 ---------- */
  function pad2(n) { return String(n).padStart(2, '0'); }

  HC.today = function (d) {
    var x = d ? new Date(d) : new Date();
    return x.getFullYear() + '-' + pad2(x.getMonth() + 1) + '-' + pad2(x.getDate());
  };
  HC.parse = function (s) {
    var p = String(s).split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  };
  HC.isDate = function (s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); };
  HC.daysBetween = function (a, b) {
    var A = HC.parse(a), B = HC.parse(b);
    return Math.round((B.getTime() - A.getTime()) / 86400000);
  };
  HC.addDays = function (s, n) {
    var d = HC.parse(s); d.setDate(d.getDate() + n); return HC.today(d);
  };
  HC.addMonths = function (s, m) {
    var d = HC.parse(s), day = d.getDate();
    d.setMonth(d.getMonth() + m);
    if (d.getDate() < day) d.setDate(0);
    return HC.today(d);
  };
  HC.monthOf = function (s) { return String(s || '').slice(0, 7); };
  HC.prevMonth = function (ym) {
    var p = ym.split('-').map(Number), d = new Date(p[0], p[1] - 2, 1);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  };
  HC.nextMonth = function (ym) {
    var p = ym.split('-').map(Number), d = new Date(p[0], p[1], 1);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  };
  HC.monthLabel = function (ym) { var p = ym.split('-').map(Number); return p[0] + '년 ' + p[1] + '월'; };
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  HC.weekday = function (s) { return WD[HC.parse(s).getDay()]; };
  HC.fmtDate = function (s, style) {
    if (!s) return '—';
    var p = s.split('-').map(Number);
    if (style === 'md') return p[1] + '월 ' + p[2] + '일';
    if (style === 'mdw') return p[1] + '월 ' + p[2] + '일 (' + HC.weekday(s) + ')';
    return p[0] + '. ' + pad2(p[1]) + '. ' + pad2(p[2]) + '.';
  };
  HC.fmtStamp = function (d) {
    var x = d ? new Date(d) : new Date();
    return x.getFullYear() + '. ' + pad2(x.getMonth() + 1) + '. ' + pad2(x.getDate()) + '. ' +
      pad2(x.getHours()) + ':' + pad2(x.getMinutes());
  };

  /* ---------- 숫자 ---------- */
  HC.num = function (n) { return Math.round(Number(n) || 0).toLocaleString('ko-KR'); };
  HC.won = function (n) { return HC.num(n) + '원'; };
  HC.parseNum = function (v) {
    if (typeof v === 'number') return Math.round(v);
    return Math.round(Number(String(v == null ? '' : v).replace(/[^0-9.-]/g, '')) || 0);
  };
  HC.pct = function (n, digits) { return (Math.round(n * Math.pow(10, digits || 0)) / Math.pow(10, digits || 0)).toFixed(digits || 0); };
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  HC.clamp = clamp;

  /* ---------- 빈 상태 ---------- */
  HC.emptyState = function () {
    return {
      version: 1,
      studio: { name: '', owner: '', phone: '', account: '', memo: '' },
      settings: {
        penaltyRate: 10,
        deductNoshow: 1,
        deductCancelSame: 1,
        deductCancelBefore: 0,
        holdExtends: true,
        defaultValidityMonths: 3,
        expiryWarnDays: 14,
        lowRemainCount: 2,
        dormantDays: 21
      },
      members: [],
      passes: [],
      sessions: [],
      payments: [],
      refunds: [],
      license: null,
      meta: { firstRun: true, createdAt: null, checklist: { member: false, pass: false, session: false, report: false } }
    };
  };

  HC.normalize = function (s) {
    var base = HC.emptyState();
    s = s || {};
    var out = JSON.parse(JSON.stringify(base));
    if (s.studio) out.studio = Object.assign(out.studio, s.studio);
    if (s.settings) out.settings = Object.assign(out.settings, s.settings);
    ['members', 'passes', 'sessions', 'payments', 'refunds'].forEach(function (k) {
      if (Array.isArray(s[k])) out[k] = s[k];
    });
    if (s.license) out.license = s.license;
    if (s.meta) out.meta = Object.assign(out.meta, s.meta);
    return out;
  };

  /* ---------- 유틸 ---------- */
  var rot = 0;
  HC.id = function (prefix) {
    rot = (rot + 1) % 1296;
    return (prefix || 'x') + '_' + Date.now().toString(36) + rot.toString(36) + Math.floor(Math.random() * 1296).toString(36);
  };

  HC.statusLabel = function (st) {
    return {
      active: '이용 중', expiring: '만료 임박', low: '잔여 적음', used_up: '소진',
      expired: '기간 만료', upcoming: '시작 전', closed: '종료'
    }[st] || st;
  };
  HC.sessionLabel = function (st) {
    return { present: '출석', noshow: '노쇼', cancel_same: '당일취소', cancel_before: '사전취소', hold: '휴강' }[st] || st;
  };
  HC.reasonLabel = function (r) {
    return { member: '회원 사정', studio: '업체(업소) 사정', misdescribed: '계약·광고 내용과 다름' }[r] || r;
  };
  HC.methodLabel = function (m) {
    return { card: '카드', bank: '계좌이체', cash: '현금', other: '기타' }[m] || m;
  };
  HC.kindLabel = function (k) { return k === 'period' ? '기간제' : '횟수제'; };

  /* ---------- 수강권 계산 ---------- */
  HC.passContractDays = function (p) {
    return HC.daysBetween(p.start, p.end) + 1 + (p.holdDays || 0);
  };
  /* 오늘 기준 계약 소멸일(홀딩 반영) */
  HC.passExpiry = function (p) {
    return HC.addDays(p.end, p.holdDays || 0);
  };
  /* 오늘까지 지난 일수 (시작일 당일은 0일) */
  HC.passElapsedDays = function (p, today) {
    var total = HC.passContractDays(p);
    return clamp(HC.daysBetween(p.start, today || HC.today()), 0, total);
  };
  HC.passUsed = function (p, sessions) {
    var sum = 0;
    (sessions || []).forEach(function (s) { if (s.passId === p.id) sum += (Number(s.deduct) || 0); });
    return sum;
  };
  HC.passPaid = function (p, payments) {
    var sum = 0;
    (payments || []).forEach(function (x) { if (x.passId === p.id) sum += (Number(x.amount) || 0); });
    return sum;
  };
  HC.perSession = function (p) {
    if (p.kind === 'count' && p.totalCount > 0) return Math.round(p.price / p.totalCount);
    return 0;
  };

  HC.sessionDeduct = function (status, pass, settings) {
    var st = settings || HC.emptyState().settings;
    if (!pass || pass.kind !== 'count') {
      if (status === 'hold') return 0;
      return 0; // 기간제는 횟수 차감 없음
    }
    switch (status) {
      case 'present': return 1;
      case 'noshow': return Number(st.deductNoshow == null ? 1 : st.deductNoshow);
      case 'cancel_same': return Number(st.deductCancelSame == null ? 1 : st.deductCancelSame);
      case 'cancel_before': return Number(st.deductCancelBefore == null ? 0 : st.deductCancelBefore);
      default: return 0;
    }
  };

  /* 수강권 상태 한 벌 */
  HC.passStat = function (p, ctx) {
    ctx = ctx || {};
    var today = ctx.today || HC.today();
    var settings = ctx.settings || HC.emptyState().settings;
    var sessions = ctx.sessions || [];
    var payments = ctx.payments || [];
    var used = HC.passUsed(p, sessions);
    var paid = HC.passPaid(p, payments);
    var expiry = HC.passExpiry(p);
    var daysLeft = HC.daysBetween(today, expiry);
    var contractDays = HC.passContractDays(p);
    var elapsed = HC.passElapsedDays(p, today);
    var remaining = p.kind === 'count' ? Math.max(0, (Number(p.totalCount) || 0) - used) : null;
    var per = HC.perSession(p);
    var status = 'active';
    if (p.closed) status = 'closed';
    else if (p.kind === 'count' && remaining <= 0) status = 'used_up';
    else if (daysLeft < 0) status = 'expired';
    else if (HC.daysBetween(today, p.start) > 0) status = 'upcoming';
    else if (daysLeft <= (settings.expiryWarnDays || 14)) status = 'expiring';
    else if (p.kind === 'count' && remaining <= (settings.lowRemainCount || 2)) status = 'low';
    var usedValue = p.kind === 'count' ? used * per : Math.round(p.price * elapsed / (contractDays || 1));
    var liability = 0;
    if (status !== 'closed') {
      if (p.kind === 'count') liability = remaining * per;
      else {
        var leftDays = clamp(daysLeft, 0, contractDays);
        liability = Math.round(p.price * leftDays / (contractDays || 1));
      }
    }
    return {
      used: used, remaining: remaining, paid: paid, unpaid: Math.max(0, (Number(p.price) || 0) - paid),
      expiry: expiry, daysLeft: daysLeft, contractDays: contractDays, elapsed: elapsed,
      perSession: per, status: status, usedValue: usedValue, liability: liability,
      open: !p.closed && daysLeft >= 0 && !(p.kind === 'count' && remaining <= 0)
    };
  };

  /* ---------- 환불 계산 (공정위 요가·필라테스 표준약관 제10083호 / 소비자분쟁해결기준 체육시설업) ---------- */
  HC.calcRefund = function (input) {
    var kind = input.kind === 'period' ? 'period' : 'count';
    var price = Math.max(0, Math.round(Number(input.price) || 0));
    var rate = input.penaltyRate == null ? 0.10 : Number(input.penaltyRate);
    var reason = input.reason || 'member';
    var started = !!input.started;
    var penalty = Math.round(price * rate);
    var usedPortion = 0;
    var ratio = 0;
    if (kind === 'count') {
      var total = Math.max(1, Math.round(Number(input.totalCount) || 1));
      var used = clamp(Math.round(Number(input.usedCount) || 0), 0, total);
      ratio = used / total;
      usedPortion = Math.round(price * ratio);
    } else {
      var totalDays = Math.max(1, Math.round(Number(input.totalDays) || 1));
      var elapsed = clamp(Math.round(Number(input.elapsedDays) || 0), 0, totalDays);
      ratio = elapsed / totalDays;
      usedPortion = Math.round(price * ratio);
    }
    var amount;
    if (reason === 'misdescribed') {
      amount = price;
    } else if (reason === 'studio') {
      amount = started ? price - usedPortion + penalty : price + penalty;
    } else {
      amount = started ? price - usedPortion - penalty : price - penalty;
    }
    amount = Math.max(0, Math.round(amount));
    return {
      kind: kind, price: price, penalty: penalty, usedPortion: usedPortion,
      ratio: ratio, amount: amount, reason: reason, started: started, penaltyRate: rate
    };
  };

  /* 수강권에서 바로 환불 계산 (prefill) */
  HC.refundFromPass = function (p, ctx, opts) {
    ctx = ctx || {}; opts = opts || {};
    var today = ctx.today || HC.today();
    var st = HC.passStat(p, ctx);
    var started = HC.daysBetween(p.start, today) >= 0 && (HC.daysBetween(today, p.start) <= 0);
    // 시작일 당일부터 '이용 시작 후'로 본다
    started = HC.daysBetween(today, p.start) <= 0;
    var input = {
      kind: p.kind, price: p.price, penaltyRate: (ctx.settings && ctx.settings.penaltyRate || 10) / 100,
      reason: opts.reason || 'member', started: started
    };
    if (p.kind === 'count') {
      input.totalCount = p.totalCount;
      input.usedCount = opts.usedCount == null ? st.used : opts.usedCount;
    } else {
      input.totalDays = st.contractDays;
      input.elapsedDays = opts.elapsedDays == null ? st.elapsed : opts.elapsedDays;
    }
    var r = HC.calcRefund(input);
    r.totalCount = p.totalCount || null;
    r.usedCount = p.kind === 'count' ? clamp(Math.round(opts.usedCount == null ? st.used : opts.usedCount), 0, p.totalCount) : null;
    r.totalDays = st.contractDays;
    r.elapsedDays = clamp(Math.round(opts.elapsedDays == null ? st.elapsed : opts.elapsedDays), 0, st.contractDays);
    r.memberId = p.memberId; r.passId = p.id;
    return r;
  };

  /* ---------- 월 집계 ---------- */
  HC.monthSummary = function (state, ym, today) {
    today = today || HC.today();
    var passes = state.passes || [];
    var byId = {}; passes.forEach(function (p) { byId[p.id] = p; });
    var payments = (state.payments || []).filter(function (x) { return HC.monthOf(x.date) === ym; });
    var paymentsTotal = payments.reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0);
    var refunds = (state.refunds || []).filter(function (x) { return HC.monthOf(x.date) === ym; });
    var refundsTotal = refunds.reduce(function (a, x) { return a + (Number(x.amount) || 0); }, 0);
    var sessions = (state.sessions || []).filter(function (x) { return HC.monthOf(x.date) === ym; });
    var cnt = { present: 0, noshow: 0, cancel_same: 0, cancel_before: 0, hold: 0 };
    var deductTotal = 0, earned = 0;
    sessions.forEach(function (s) {
      if (cnt[s.status] != null) cnt[s.status]++;
      var d = Number(s.deduct) || 0;
      deductTotal += d;
      var p = byId[s.passId];
      if (p && p.kind === 'count' && d > 0) earned += d * HC.perSession(p);
    });
    var newPasses = passes.filter(function (p) { return HC.monthOf(p.createdAt || p.start) === ym; });
    return {
      ym: ym, paymentsTotal: paymentsTotal, paymentsCount: payments.length,
      refundsTotal: refundsTotal, refundsCount: refunds.length,
      sessions: sessions, sessionCount: sessions.length, cnt: cnt,
      deductTotal: deductTotal, earned: earned, newPasses: newPasses,
      netCash: paymentsTotal - refundsTotal
    };
  };

  /* 최근 n개월 (포함 이번 달) */
  HC.lastMonths = function (today, n) {
    var out = [], ym = HC.monthOf(today || HC.today());
    for (var i = 0; i < n; i++) { out.unshift(ym); ym = HC.prevMonth(ym); }
    return out;
  };

  /* 대시보드 숫자 */
  HC.overview = function (state, today) {
    today = today || HC.today();
    var settings = state.settings || HC.emptyState().settings;
    var ctx = { today: today, settings: settings, sessions: state.sessions, payments: state.payments };
    var passes = state.passes || [];
    var members = state.members || [];
    var mById = {}; members.forEach(function (m) { mById[m.id] = m; });
    var activeMembers = members.filter(function (m) { return m.status !== 'ended'; });
    var openPasses = 0, liability = 0, unpaid = 0;
    var statByPass = {};
    passes.forEach(function (p) {
      var st = HC.passStat(p, ctx);
      statByPass[p.id] = st;
      if (st.open) openPasses++;
      liability += st.liability;
      if (!p.closed) unpaid += st.unpaid;
    });
    var ym = HC.monthOf(today);
    var ms = HC.monthSummary(state, ym, today);

    /* 최근 출석일 */
    var lastByMember = {};
    (state.sessions || []).forEach(function (s) {
      if (!lastByMember[s.memberId] || s.date > lastByMember[s.memberId]) lastByMember[s.memberId] = s.date;
    });

    var attention = [];
    passes.forEach(function (p) {
      if (p.closed) return;
      var st = statByPass[p.id];
      var m = mById[p.memberId];
      if (!m) return;
      if (st.status === 'expiring' || st.status === 'low' || st.status === 'used_up' || st.status === 'expired') {
        attention.push({ type: st.status, member: m, pass: p, stat: st });
      }
      if (st.unpaid > 0) attention.push({ type: 'unpaid', member: m, pass: p, stat: st });
    });
    var dormant = [];
    activeMembers.forEach(function (m) {
      var myPasses = passes.filter(function (p) { return p.memberId === m.id && statByPass[p.id].open; });
      if (!myPasses.length) return;
      var last = lastByMember[m.id];
      var gap = last ? HC.daysBetween(last, today) : 999;
      if (gap >= (settings.dormantDays || 21)) dormant.push({ type: 'dormant', member: m, pass: myPasses[0], stat: statByPass[myPasses[0].id], gap: gap });
    });

    /* 월별 추이 */
    var months = HC.lastMonths(today, 6).map(function (k) {
      var s = HC.monthSummary(state, k, today);
      return { ym: k, payments: s.paymentsTotal, earned: s.earned, deduct: s.deductTotal };
    });

    return {
      today: today, ym: ym, month: ms,
      members: members.length, activeMembers: activeMembers.length, openPasses: openPasses,
      liability: liability, unpaid: unpaid,
      monthlyPayments: ms.paymentsTotal, monthlyEarned: ms.earned,
      monthlyDeduct: ms.deductTotal, monthlyRefunds: ms.refundsTotal,
      attention: attention, dormant: dormant, months: months,
      lastByMember: lastByMember, statByPass: statByPass
    };
  };

  /* ---------- CSV ---------- */
  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  HC.toCSV = function (rows) {
    return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
  };

  /* ---------- 라이선스 (오프라인 키) ---------- */
  /* SHA-256 (동기, 작은 입력 전용) */
  function sha256Bytes(bytes) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var l = bytes.length, bitLen = l * 8;
    var withPad = new Uint8Array((((l + 9) >> 6) + 1) << 6);
    withPad.set(bytes); withPad[l] = 0x80;
    var dv = new DataView(withPad.buffer);
    dv.setUint32(withPad.length - 4, bitLen >>> 0, false);
    dv.setUint32(withPad.length - 8, Math.floor(bitLen / 4294967296), false);
    var w = new Uint32Array(64);
    for (var off = 0; off < withPad.length; off += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (i = 16; i < 64; i++) {
        var s0 = ((w[i-15] >>> 7) | (w[i-15] << 25)) ^ ((w[i-15] >>> 18) | (w[i-15] << 14)) ^ (w[i-15] >>> 3);
        var s1 = ((w[i-2] >>> 17) | (w[i-2] << 15)) ^ ((w[i-2] >>> 19) | (w[i-2] << 13)) ^ (w[i-2] >>> 10);
        w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
      }
      var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for (i = 0; i < 64; i++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    var out = new Uint8Array(32);
    for (i = 0; i < 8; i++) { out[i*4]=H[i]>>>24; out[i*4+1]=(H[i]>>>16)&255; out[i*4+2]=(H[i]>>>8)&255; out[i*4+3]=H[i]&255; }
    return out;
  }
  function hmacSha256(keyBytes, msgBytes) {
    var B = 64, k = keyBytes.length > B ? sha256Bytes(keyBytes) : keyBytes;
    var kk = new Uint8Array(B); kk.set(k);
    var ip = new Uint8Array(B + msgBytes.length), op = new Uint8Array(B + 32);
    for (var i = 0; i < B; i++) { ip[i] = kk[i] ^ 0x36; op[i] = kk[i] ^ 0x5c; }
    ip.set(msgBytes, B);
    var inner = sha256Bytes(ip); op.set(inner, B);
    return sha256Bytes(op);
  }
  function hexOf(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16); return s; }
  function bytesOfHex(h) { var out = []; for (var i = 0; i < h.length; i += 2) out.push(parseInt(h.substr(i, 2), 16)); return new Uint8Array(out); }

  /* 키 생성기(tools/gen_license.py)와 같은 비밀값. 여러 조각으로 나눠 두었다. */
  var SECRET_PARTS = [91,29,143,58,204,77,131,190,44,66,17,238,9,158,222,31,73,112,5,187,96,61,250,14,35,124,199,42,88,171,16,67];
  var SECRET = new Uint8Array(SECRET_PARTS.map(function (n, i) { return (n ^ ((i * 37 + 11) & 255)) & 255; }));

  HC.LIMITS = { members: 3, passes: 3, sessions: 20 };
  HC.PRO_PRICE = 39000;
  HC.PRO_PRICE_USD = 29;

  HC.keyPayload = function (payloadHex) {
    var mac = hmacSha256(SECRET, new TextEncoder().encode('hoecha-pro-v1:' + payloadHex));
    return hexOf(mac.slice(0, 8)).toUpperCase();
  };
  HC.verifyLicense = function (raw) {
    if (!raw) return { ok: false, reason: 'empty' };
    var k = String(raw).trim().toUpperCase().replace(/\s+/g, '');
    k = k.replace(/^HOECHA[-_]?/, '');
    var parts = k.split('-').filter(Boolean);
    if (parts.length !== 2 || !/^[0-9A-F]{8}$/.test(parts[0]) || !/^[0-9A-F]{16}$/.test(parts[1])) {
      return { ok: false, reason: 'format' };
    }
    var want = HC.keyPayload(parts[0]);
    if (want !== parts[1]) return { ok: false, reason: 'signature' };
    var p = bytesOfHex(parts[0]);
    if (p[0] !== 1 || p[1] !== 1) return { ok: false, reason: 'version' };
    return { ok: true, tier: 'pro', serial: parts[0].slice(2), key: 'HOECHA-' + parts[0] + '-' + parts[1] };
  };
  /* 생성기와 검증용 (도구·테스트에서만 사용) */
  HC._makeKey = function (serial) {
    var rnd = Math.floor(Math.random() * 65536);
    var payload = [1, 1, (rnd >> 8) & 255, rnd & 255];
    var pHex = hexOf(new Uint8Array(payload)).toUpperCase();
    return 'HOECHA-' + pHex + '-' + HC.keyPayload(pHex);
  };

  global.HoechaCore = HC;
  if (typeof module !== 'undefined' && module.exports) module.exports = HC;
})(typeof window !== 'undefined' ? window : globalThis);
