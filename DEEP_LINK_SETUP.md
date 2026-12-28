# 딥링크 · 유니버설 링크 설정 (회차지기 · 호실지기 · Sieve)

호스트 `https://kmisuk9999-stack.github.io` 하나를 세 제품이 나눠 쓴다.

| 제품 | 배포 저장소 | 주소 |
| --- | --- | --- |
| 회차지기 (Hoecha) | `kmisuk9999-stack/kmisuk9999-stack.github.io` (`main`) | `https://kmisuk9999-stack.github.io/hoecha/` |
| 호실지기 (Hosil) | `kmisuk9999-stack/kKk` (`gh-pages`) | `https://kmisuk9999-stack.github.io/kKk/apps/hosil/` |
| Sieve | `kmisuk9999-stack/kKk` (`gh-pages`) | `https://kmisuk9999-stack.github.io/kKk/` |

모든 화면 주소는 해시 라우트다. 해시는 서버로 보내지지 않으므로 정적 GitHub Pages에서도
새로고침·공유가 그대로 동작하고, 서버 라우팅 규칙이 필요 없다.

## 1. 화면 딥링크

### 회차지기
- `#/home`, `#/members`, `#/passes`, `#/attendance`, `#/refund`, `#/reports`, `#/data`
- `#/members?member=<회원 id>` — 회원 상세 열기
- `#/passes?pass=<수강권 id>` — 수강권 줄 강조·스크롤
- `#/attendance?pass=<수강권 id>&date=YYYY-MM-DD` — 출결 화면에서 수강권·날짜 프리필
- `#/refund?pass=<수강권 id>&reason=member|studio|misdescribed&started=0|1&used=N&days=N` — 환불 계산 프리필
- `#/reports?month=YYYY-MM&kind=monthly|attendance` — 리포트 월·종류

### 호실지기
- `#/home`, `#/units`, `#/rent`, `#/deadlines`, `#/settle`, `#/report`, `#/data`
- `#/units?unit=<호실 id>` — 호실 상세 열기 / `#/units?building=<건물 id>` — 건물 필터
- `#/rent?month=YYYY-MM&lease=<계약 id>` — 그 달 수납 화면, 계약 줄 강조
- `#/deadlines?lease=<계약 id>` — 만기·신고 화면에서 계약 강조
- `#/settle?lease=<계약 id>&date=YYYY-MM-DD` — 퇴거 정산 계약·퇴거일 프리필
- `#/report?year=YYYY` — 연간 리포트 연도

### Sieve
- `#/` — 랜딩, `#/app` — 작업대
- `#/app?sample=1` — 내장 샘플(orders 6,000행·customers 900행)을 불러 바로 실행
- `#/app?sample=1&sql=<URL 인코딩한 SQL>&tab=chart|profile|results` — SQL을 작업대에 싣고 실행
- `#/app?sql=<SQL>` — SQL만 프리필(받는 사람은 자기 파일을 연다)

각 제품의 **공유** 버튼은 지금 보고 있는 화면의 위 주소를 만든다. 모바일에서는
`navigator.share`(공유 시트), 그 밖에는 클립보드 복사로 떨어진다.

## 2. 설치형 PWA로 링크 열기 (manifest)

| 제품 | `protocol_handlers` | `share_target` |
| --- | --- | --- |
| 회차지기 | `web+hoecha://…` → `./?link=%s` | `./` (GET, title/text/url) |
| 호실지기 | `web+hosil://…` → `./?link=%s` | `./` (GET, title/text/url) |
| Sieve | `web+sieve://…` → `./?link=%s` | `./` (GET, title/text/url) |

- 프로토콜 예: `web+hoecha://members?member=m1`, `web+hosil://rent?month=2026-12`,
  `web+sieve://app?sample=1&sql=SELECT%20COUNT(*)%20FROM%20orders`
- 앱으로 들어온 `?link=…` 또는 `?url=…`/`?text=…`는 앱이 시작할 때 해시 라우트로 바꾸고
  주소창에서 지운다. 공유 시트에서 회차지기·호실지기·Sieve 링크를 공유하면 그 화면이 바로 열린다.
- Sieve 공유 대상은 텍스트가 SQL(`SELECT`/`WITH`)이면 샘플 데이터와 함께 작업대에 싣는다.
- `shortcuts`(앱 아이콘 길게 누르기)도 같은 해시 주소를 쓴다.

## 3. 네이티브 앱이 생겼을 때: `/.well-known/`

호스트 루트의 파일은 이 저장소(`_deploy-root`)가 서빙한다. 지금은 네이티브 앱의 패키지명·
서명 지문·팀 ID·번들 ID가 없으므로 **가짜 값을 넣지 않았다.** 두 파일은 "등록된 앱 없음"을
뜻하는 빈 선언만 담고 있고, 값이 생기면 아래 템플릿으로 교체하면 된다.

- `https://kmisuk9999-stack.github.io/.well-known/assetlinks.json` (Android App Links / TWA)
- `https://kmisuk9999-stack.github.io/.well-known/apple-app-site-association` (iOS Universal Links)

### assetlinks.json 템플릿
```json
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "<ANDROID_PACKAGE_NAME>",
      "sha256_cert_fingerprints": ["<SHA256_CERT_FINGERPRINT>"]
    }
  }
]
```
- 한 호스트에 앱이 여러 개면 배열에 항목을 더한다(회차지기·호실지기·Sieve 각각).
- 지문은 `keytool -list -v -keystore <keystore> -alias <alias>`의 SHA-256, 또는 Play 앱 서명 키의 지문.
- 앱이 TWA(Trusted Web Activity)라면 `assetlinks.json`에 같은 패키지로 등록하고
  `https://kmisuk9999-stack.github.io/hoecha/` 같은 `start_url`을 맞춘다.

### apple-app-site-association 템플릿
```json
{
  "applinks": {
    "details": [
      {
        "appIDs": ["<TEAM_ID>.<BUNDLE_ID>"],
        "components": [
          { "/": "/hoecha/*", "comment": "회차지기" },
          { "/": "/kKk/apps/hosil/*", "comment": "호실지기" },
          { "/": "/kKk/*", "comment": "Sieve" }
        ]
      }
    ]
  }
}
```
- iOS Universal Links는 해시(`#/...`)를 서버에서 보지 못한다. 네이티브 앱이 생기면
  해시 대신 쿼리 경로(`/hoecha/members?member=m1`)를 함께 열어 주거나, 앱 안에서 해시를 그대로
  읽어 같은 라우트로 보낸다.
- Apple은 이 파일을 `application/json`으로, 리다이렉트 없이 서빙하라고 요구한다.
  GitHub Pages는 확장자가 없는 파일을 `application/octet-stream`으로 줄 수 있다. 값이 생겨
  실제로 등록할 때는 헤더를 지정할 수 있는 호스팅(Cloudflare Pages `_headers`, Vercel `headers`)으로
  옮기거나 그쪽 도메인에 두고 확인한다.

### 배포 후 확인
```bash
curl -sI https://kmisuk9999-stack.github.io/.well-known/assetlinks.json
curl -sI https://kmisuk9999-stack.github.io/.well-known/apple-app-site-association
curl -s  https://kmisuk9999-stack.github.io/hoecha/manifest.webmanifest | python3 -m json.tool
```
- Android: `https://developers.google.com/digital-asset-links/tools/generator`에서 호스트 검증.
- iOS: `https://app-site-association.cdn-apple.com/a/v1/kmisuk9999-stack.github.io`에서 Apple CDN 캐시 확인.

## 4. 지금 상태의 "유니버설 링크"

네이티브 앱 없이도 세 제품은 모두 설치형 PWA다. Android Chrome에서 앱을 설치한 뒤 같은 호스트의
링크를 누르면 설치된 앱 창(scope 안)에서 열리고, iOS는 Safari에서 열린 뒤 홈 화면 추가로 앱처럼 쓸 수 있다.
그래서 공유 링크는 지금도 바로 해당 화면으로 들어간다.
