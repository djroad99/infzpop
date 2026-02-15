# Infzpop — 다음 작업 우선순위 (1인 MVP 기준)

**진짜 문제 한 줄 요약:**  
코드가 “DB 캐시 → 권한 → 결제 → Export → Brand Insight”의 **연결고리**를 아직 못 만들었다. UI/라우트/흐름은 거의 갖춰졌는데, **핵심 엔진(실데이터·DB·결제·권한/쿼터)이 전부 ‘미연결’** 상태라, 보여주기는 되는데 **‘작동’이 안 하는 구간**이 MVP 병목으로 남아 있음.

---

## 1) 현재 문제 상황 (핵심 병목 진단)

### A. 전 페이지가 실데이터가 아니라 mock에 붙어 있음 **(가장 큰 병목)**

| | |
|--|--|
| **원인** | 랭킹/검색/프로필/브랜드 모두 `lib/adapters/instagram.ts` mock 데이터 사용. |
| **증상** | DB에 쌓이는 게 없어서 “검색/랭킹/브랜드 인사이트”가 고정된 데모처럼 보임. Export도 결국 mock 기반이면 “돈값”이 안 나옴. |
| **리스크** | 결제까지 붙여도 “데이터가 가짜”면 전환/리텐션이 급락. |

### B. Supabase 스키마는 있는데 앱이 DB를 읽고/쓰지 않음

| | |
|--|--|
| **원인** | `supabase/migrations/001_initial_schema.sql` 는 존재하지만 `influencer_cache` / `brand_dictionary` 를 앱에서 **미사용**. |
| **증상** | “데이터 파이프라인/캐시/브랜드 사전” 전략이 실제 기능으로 연결되지 않음. |
| **리스크** | MVP가 “정적 프론트”로 남음. |

### C. 결제 UX가 막혀 있음 (수익화 병목)

| | |
|--|--|
| **원인** | Settings의 “Upgrade to Pro” 버튼이 checkout으로 **연결되지 않음**. |
| **증상** | 사용자가 구독하려 해도 결제 화면으로 못 감. |
| **리스크** | 전환 퍼널이 끊겨서 매출 0. |

### D. 결제 성공 후 Pro 반영이 즉시 안 될 수 있음 (상태 동기화 문제)

| | |
|--|--|
| **원인** | 웹훅이 `users` 를 pro로 업데이트한다는 전제인데, success 페이지에서 **상태 refresh 보장 없음**. |
| **증상** | 결제 완료했는데 UI가 계속 Member처럼 보여 “버그 체감”. |
| **리스크** | 환불/CS 폭증, 신뢰도 하락. |

### E. 권한/쿼터(특히 검색 API)가 열려 있음 (남용 리스크)

| | |
|--|--|
| **원인** | `/api/search` 에 **로그인/쿼터 검사 없음**. |
| **증상** | 누구나 무제한 호출 가능. |
| **리스크** | API 비용 폭발 / Rate limit / 서비스 다운. |

### F. UX 불일치 (작지만 계속 거슬리는 버그)

| | |
|--|--|
| **원인** | Explore에서 `/ranking?category=beauty` 로 링크하지만 ranking이 **URL query를 읽지 않음**. 리스트는 만들기/삭제만 있고 **“프로필에서 리스트에 추가”**가 없음. |
| **증상** | 딥링크 무효, 리스트 활용도 낮음. |
| **리스크** | 만족도·재방문 하락. |

---

## 2) 1인 MVP 기준 해결 우선순위 (막힌 것부터 뚫기)

### 0단계: 배포/환경변수/DB부터 “실행 가능” 상태 만들기

- [ ] **Supabase 마이그레이션 적용** (`supabase db push` 또는 동일 스키마 수동 적용)
- [ ] **Vercel env 세팅** (이미 했다면 스킵): Supabase URL/anon key/service role + Creem API key / webhook secret / product ID

→ 이게 안 되면 결제·캐시·리스트 전부 동작 불가.

---

### 1단계: 결제 퍼널 “한 방에” 완성 (매출 가능 상태)

- [ ] **Settings “Upgrade” 버튼** → `POST /api/checkout` 연결 후 `checkout_url` 로 리다이렉트
- [ ] **Creem webhook** → `users.plan_level = 'pro'` 업데이트 확실히 (이미 구현됨, 배포/키만 확인)
- [ ] **`/billing/success` 진입 시** `router.refresh()` 또는 `useUser().refresh()` 로 **즉시 반영**

→ 이 3개가 되면 “구독 버튼 눌러도 안 됨 / 결제했는데 반영 안 됨” 류의 치명 버그가 사라짐.

---

### 2단계: 권한/쿼터로 “Pro 혜택 차별”을 실제로 걸기

- [ ] **`/api/search`** 에 최소한의 방어: 로그인 여부 + 쿼터 차감(또는 일일 한도) + 필요 시 Rate-limit
- [ ] **Export(프로필/브랜드) API** 는 Pro만 + 월 한도 적용 (스펙에 있으면 코드에 반영)

→ 무제한 남용 차단, Pro 가치 명확화.

---

### 3단계: 실데이터는 “풀 파이프라인” 말고, DB 캐시 우선 연결로 착지

“외부 수집 → Supabase 캐시”는 시간이 걸리므로, MVP는 쪼개서:

- **Step A (오늘 바로 체감):** 페이지들이 **“Supabase 우선 조회”** 하도록 변경  
  (랭킹/검색/프로필/브랜드가 `influencer_cache` / `brand_dictionary` 또는 집계 캐시를 먼저 읽고, 없으면 mock 폴백)
- **Step B (데이터 최소 주입):** `influencer_cache` 에 **시드 데이터**라도 넣어서 mock 탈출
- **Step C (나중):** Apify / RapidAPI / 크롤러로 자동 수집

---

### 4단계: Brand Insight — “브랜드 사전 + 집계 캐시”만 먼저

- [ ] **`brand_dictionary`** 를 실제로 쓰게 만들고, 집계 결과를 캐시에 저장
- [ ] 랜딩 / `brands` / `b/[id]` 가 **캐시를 읽도록** 전환

---

### 5단계: UX 잔버그 2개 (금방 끝, 만족도 상승)

- [ ] **Ranking** 에서 **`category` query** 읽어서 초기 필터에 반영
- [ ] **프로필 → 리스트에 추가** 구현 (선택한 리스트의 `influencer_ids` 에 추가)

---

## 3) 지금 당장 “문제 상황”으로 보이는 Top 3 (먼저 확인할 것)

| # | 확인 항목 | 방법 |
|---|-----------|------|
| 1 | **Upgrade 버튼 클릭해도 checkout 이동이 안 되는지** | Settings → Billing → “Upgrade to Pro” 클릭 → Creem 결제 페이지로 이동하는지 확인. (코드 수정 후에는 이동해야 함) |
| 2 | **결제 성공 후 Pro 반영이 새로고침 없이는 안 되는지** | 테스트 결제 후 `/billing/success` 도착 시, Settings/우측 패널 등에서 **새로고침 없이** Pro로 보이는지 확인. (코드 수정 후에는 즉시 반영되어야 함) |
| 3 | **실제 DB에 `influencer_cache` / `brand_dictionary` 가 존재하고 데이터가 들어가 있는지** | Supabase Dashboard → Table Editor 로 두 테이블 존재 여부·행 존재 여부 확인. 없으면 전부 mock처럼 보이는 게 정상. |

---

## 체크리스트 요약

| 단계 | 항목 | 상태 |
|------|------|------|
| 0 | Supabase 마이그레이션 적용 | 수동 (docs/DEMO_SETUP.md) |
| 0 | Vercel(또는 배포) env 세팅 | 확인 필요 |
| 0 | 시드 API (POST /api/admin/seed) | ✅ 구현 |
| 1 | Settings “Upgrade” → checkout 연결 | ✅ 코드 반영 |
| 1 | Creem webhook → users.plan 업데이트 | 구현됨 (배포/키 확인) |
| 1 | Billing success 시 유저/플랜 리프레시 | ✅ 코드 반영 |
| 2 | /api/search 로그인 필수 | ✅ 코드 반영 |
| 2 | Export API Pro만 + 월 한도 | ✅ 기존 구현 유지 |
| 3A | 페이지 “Supabase 우선 조회” | ✅ lib/data/influencer + API 연동 |
| 3B | influencer_cache 시드 (시드 API) | ✅ 구현 |
| 3C | 외부 수집 파이프라인 | 나중 |
| 4 | brand_dictionary 데이터 레이어 | ✅ lib/data/brand.ts (메트릭은 mock) |
| 5 | Ranking category query 반영 | ✅ 코드 반영 |
| 5 | 프로필 → 리스트에 추가 | ✅ AddToListButton |

**실제 비즈니스 운영** 시 점검할 항목은 `docs/BUSINESS_OPERATIONS.md` 참고.
