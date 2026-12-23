/* 회차지기 샘플 자료 — "바른결 필라테스" (가상 스튜디오, 가상 인물).
 * 오늘 날짜를 기준으로 상대 날짜를 만들어 만료 임박·소진·미수·홀딩·환불·휴면 같은 상태가 골고루 보이게 한다.
 */
(function (global) {
  'use strict';
  var HC = global.HoechaCore;
  if (!HC) return;

  global.HoechaSample = {
    build: function (today) {
      var T = today || HC.today();
      var S = HC.emptyState();
      S.studio = {
        name: '바른결 필라테스',
        owner: '김하연',
        phone: '02-555-0148',
        account: '국민은행 123456-78-901234 (예금주 김하연)',
        memo: '서울 마포구 월드컵북로 42, 3층 · 평일 07:00–21:00'
      };
      S.settings.defaultValidityMonths = 3;

      var M = [
        ['m1', '오세린', '010-2841-7730', '허리 디스크 4·5번 — 굴곡 동작 조절. 증상 있으면 복압 운동 중단.', 'active', -150],
        ['m2', '한지우', '010-3920-1148', '임신 18주 — 복부 압박·복와위 금지, 담당의 운동 허가 확인됨(11월).', 'active', -120],
        ['m3', '윤서아', '010-7745-6021', '어깨 충돌 증후군 재활 병행. 오버헤드 동작 전 컨디션 확인.', 'active', -110],
        ['m4', '강도윤', '010-2219-3384', '무릎 반월판 봉합 수술(올해 3월) — 점프·딥 스쿼트 금지.', 'active', -95],
        ['m5', '임채원', '010-8853-0912', '', 'active', -80],
        ['m6', '백지호', '010-6612-4470', '야근이 잦아 평일 저녁 취소가 잦음. 주말 오전 선호.', 'active', -80],
        ['m7', '서나윤', '010-4408-2256', '출산 후 9개월 — 코어 회복 중심.', 'active', -80],
        ['m8', '조은우', '010-9127-6645', '9월부터 해외 출장으로 홀딩 신청(14일). 12월 복귀 예정.', 'paused', -70],
        ['m9', '신하린', '010-3356-8801', '', 'active', -60],
        ['m10', '권민서', '010-5094-7723', '첫 4주는 기초 정렬·호흡 위주로.', 'active', -50],
        ['m11', '류지안', '010-7702-1936', '', 'ended', -150],
        ['m12', '문예린', '010-6381-0027', '편두통 이력 — 고강도 유산소 후 두통 확인.', 'active', -45]
      ];
      M.forEach(function (r) {
        S.members.push({
          id: r[0], name: r[1], phone: r[2], memo: r[3], status: r[4],
          joinedAt: HC.addDays(T, r[5]), createdAt: HC.addDays(T, r[5]), sample: true
        });
      });

      /* 수강권 정의: [id, memberId, kind, title, totalCount, price, start, end, holdDays, closed, paidAmount, method] */
      var mk = function (id, memberId, kind, title, totalCount, price, start, end, holdDays, closed) {
        return {
          id: id, memberId: memberId, kind: kind, title: title,
          totalCount: totalCount, price: price, start: start, end: end,
          holdDays: holdDays || 0, closed: !!closed, note: '',
          createdAt: start, sample: true
        };
      };
      var P = [];
      var p1 = mk('p1', 'm1', 'count', '1:1 필라테스 20회', 20, 1000000, HC.addDays(T, -62), HC.addMonths(HC.addDays(T, -62), 5));
      var p2 = mk('p2', 'm2', 'count', '듀엣 필라테스 10회', 10, 350000, HC.addDays(T, -30), HC.addMonths(HC.addDays(T, -30), 3));
      var p3 = mk('p3', 'm3', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -80), HC.addMonths(HC.addDays(T, -80), 3));
      var p4 = mk('p4', 'm4', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -40), HC.addMonths(HC.addDays(T, -40), 3));
      var p5 = mk('p5', 'm5', 'count', '그룹 5:1 필라테스 20회', 20, 400000, HC.addDays(T, -22), HC.addMonths(HC.addDays(T, -22), 4));
      var p6 = mk('p6', 'm6', 'count', 'PT 10회', 10, 600000, HC.addDays(T, -100), HC.addDays(T, 5));
      var p7 = mk('p7', 'm7', 'period', '기간제 3개월 무제한', null, 550000, HC.addDays(T, -80), HC.addDays(T, 10));
      var p8 = mk('p8', 'm8', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -50), HC.addDays(T, 40), 14);
      var p9 = mk('p9', 'm9', 'count', '듀엣 필라테스 10회', 10, 350000, HC.addDays(T, -210), HC.addDays(T, -120));
      var p10 = mk('p10', 'm10', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -12), HC.addMonths(HC.addDays(T, -12), 3));
      var p11 = mk('p11', 'm10', 'count', 'PT 10회', 10, 600000, HC.addDays(T, -8), HC.addMonths(HC.addDays(T, -8), 2));
      var p12 = mk('p12', 'm12', 'count', '1:1 필라테스 20회', 20, 1000000, HC.addDays(T, -45), HC.addMonths(HC.addDays(T, -45), 5));
      var p13 = mk('p13', 'm11', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -150), HC.addMonths(HC.addDays(T, -150), 3), 0, true);
      var p14 = mk('p14', 'm5', 'period', '기간제 3개월 무제한', null, 550000, HC.addDays(T, 4), HC.addMonths(HC.addDays(T, 4), 3));
      p14.createdAt = HC.addDays(T, -2);
      var p15 = mk('p15', 'm3', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -2), HC.addMonths(HC.addDays(T, -2), 3));
      p15.createdAt = HC.addDays(T, -2);
      var p16 = mk('p16', 'm6', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -130), HC.addDays(T, -40));
      var p17 = mk('p17', 'm1', 'count', 'PT 10회', 10, 600000, HC.addDays(T, -15), HC.addMonths(HC.addDays(T, -15), 2));
      var p18 = mk('p18', 'm7', 'count', '1:1 필라테스 10회', 10, 550000, HC.addDays(T, -35), HC.addMonths(HC.addDays(T, -35), 3));
      P = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18];
      S.passes = P;

      /* 결제 */
      var pay = function (id, pass, date, amount, method) {
        var p = S.passes.filter(function (x) { return x.id === pass; })[0];
        S.payments.push({ id: id, passId: pass, memberId: p.memberId, date: date, amount: amount, method: method, memo: '', sample: true });
      };
      pay('pay1', 'p1', p1.start, 500000, 'card');
      pay('pay1b', 'p1', HC.addDays(T, -31), 500000, 'card');
      pay('pay2', 'p2', p2.start, 350000, 'bank');
      pay('pay3', 'p3', p3.start, 550000, 'card');
      pay('pay4', 'p4', p4.start, 380000, 'bank');            /* 미수 170,000 */
      pay('pay5', 'p5', p5.start, 400000, 'card');
      pay('pay6', 'p6', p6.start, 600000, 'card');
      pay('pay7', 'p7', p7.start, 550000, 'bank');
      pay('pay8', 'p8', p8.start, 550000, 'card');
      pay('pay9', 'p9', p9.start, 350000, 'bank');
      pay('pay10', 'p10', p10.start, 550000, 'card');
      pay('pay11', 'p11', p11.start, 600000, 'card');
      pay('pay12', 'p12', p12.start, 1000000, 'card');
      pay('pay13', 'p13', p13.start, 550000, 'card');
      pay('pay14', 'p14', HC.addDays(T, -2), 550000, 'bank');
      pay('pay15', 'p15', HC.addDays(T, -2), 550000, 'card');
      pay('pay16', 'p16', p16.start, 550000, 'card');
      pay('pay17', 'p17', p17.start, 600000, 'card');
      pay('pay18', 'p18', p18.start, 550000, 'bank');

      /* 환불 기록: 류지안 10회 중 3회 이용 후 회원 사정 해지 */
      var rf = HC.calcRefund({ kind: 'count', price: 550000, totalCount: 10, usedCount: 3, reason: 'member', started: true, penaltyRate: 0.10 });
      S.refunds.push({
        id: 'rf1', passId: 'p13', memberId: 'm11', date: HC.addDays(T, -115),
        reason: 'member', started: true, price: 550000, usedPortion: rf.usedPortion, penalty: rf.penalty,
        amount: rf.amount, usedCount: 3, totalCount: 10, memo: '개인 사정으로 중도 해지 · 표준약관 기준', method: 'bank', sample: true
      });

      /* 출결 생성 */
      var seq = 0;
      var addSession = function (p, date, status, deduct, memo) {
        seq++;
        S.sessions.push({
          id: 's' + seq, passId: p.id, memberId: p.memberId, date: date,
          status: status, deduct: deduct, memo: memo || '', sample: true
        });
      };
      var windowDates = function (from, to) {
        var out = [], a = from, b = to;
        if (HC.daysBetween(a, b) < 0) return out;
        var n = HC.daysBetween(a, b);
        for (var i = 0; i <= n; i++) out.push(HC.addDays(a, i));
        return out;
      };
      /* dedUse: 실제 차감 회수. flavor: {noshow:1, cancelSame:1, cancelBefore:1, hold:1} */
      var gen = function (p, dedUse, flavor, limitDate) {
        flavor = flavor || {};
        var end = limitDate || (HC.daysBetween(T, p.end) < 0 ? p.end : T);
        var from = HC.addDays(p.start, 1);
        var dates = windowDates(from, end);
        var remain = dedUse;
        var usedDates = {};
        var take = function (st, deduct, n, memo) {
          for (var k = 0; k < (n || 0); k++) {
            var idx = Math.floor(dates.length * (k + 1) / ((n || 0) + 2));
            idx = Math.max(0, Math.min(dates.length - 1, idx));
            while (usedDates[idx] && idx < dates.length - 1) idx++;
            usedDates[idx] = true;
            addSession(p, dates[idx], st, deduct, memo);
            remain -= deduct;
          }
        };
        if (flavor.cancelBefore) take('cancel_before', 0, flavor.cancelBefore, '일정 변경 연락');
        if (flavor.hold) take('hold', 0, flavor.hold, '기구 점검으로 휴강');
        if (flavor.noshow) take('noshow', 1, flavor.noshow, '무단 불참');
        if (flavor.cancelSame) take('cancel_same', 1, flavor.cancelSame, '수업 2시간 전 취소');
        if (remain < 0) remain = 0;
        var pools = [];
        for (var i = 0; i < dates.length; i++) if (!usedDates[i]) pools.push(i);
        var chosen = [];
        for (i = 0; i < remain; i++) {
          var j = Math.round((i + 1) * (pools.length - 1) / (remain + 1));
          j = Math.max(0, Math.min(pools.length - 1, j));
          while (chosen.indexOf(pools[j]) >= 0) j = (j + 1) % pools.length;
          chosen.push(pools[j]);
        }
        chosen.sort(function (a, b) { return a - b; }).forEach(function (idx) {
          addSession(p, dates[idx], 'present', p.kind === 'count' ? 1 : 0, '');
        });
      };

      gen(p1, 14, { cancelBefore: 1 });
      gen(p2, 7, { cancelBefore: 1 });
      gen(p3, 10, {});
      gen(p4, 8, { noshow: 1 });               /* 출석 7 + 노쇼 1 = 차감 8, 잔여 2 */
      gen(p5, 16, {});
      gen(p6, 8, { cancelSame: 1 });           /* 출석 7 + 당일취소 1 */
      gen(p7, 24, { hold: 1 });                /* 기간제: 차감 0, 24회 출석 */
      gen(p8, 4, {}, HC.addDays(T, -30));      /* 9월 출장 전까지만 출석 → 휴면 */
      gen(p9, 6, { hold: 1 });
      gen(p10, 3, {});
      gen(p11, 2, {});
      gen(p12, 19, { cancelBefore: 2 });
      gen(p13, 3, {}, HC.addDays(T, -120));    /* 환불 전까지 3회 */
      gen(p16, 10, {});
      gen(p17, 3, {});
      gen(p18, 5, {});
      /* p14(시작 전), p15(시작 2일 전)는 출결 없음 */

      S.sessions.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
      S.meta.firstRun = false;
      S.meta.createdAt = HC.addDays(T, -150);
      S.meta.checklist = { member: true, pass: true, session: true, report: true };
      return S;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
