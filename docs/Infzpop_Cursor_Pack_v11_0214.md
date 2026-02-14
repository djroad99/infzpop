# Infzpop Cursor Pack v11_0214

## 우선순위 규칙(충돌 시)
**Infzpop_Spec_v11_0214.json > Infzpop_Cursor_Prompt_v11_0214.txt > 이 문서(Infzpop_Cursor_Pack_v11_0214.md) > (사전 규칙/플레이북 문서)**

## 파일 역할
- **Spec(JSON)**: 단일 진실(SSOT)
- **Prompt(TXT)**: 구현 지시서
- **Pack(MD)**: UX/정책 설명(참고)

---

# Infzpop — Cursor Pack v11 (IA + Guideline + Strategy + Creem Integration)

> 목적: Cursor에 그대로 붙여넣어 MVP를 빠르게 구현하기 위한 “단일 소스 오브 트루스(SSOT)” 문서

## 0) 현재 상태 요약

- 서비스명: **Infzpop**
- 타겟: 대행사/브랜드 마케터(실무자) 중심 B2B
- 핵심 메뉴 확정: **Home / Search / Explore / Lists** (+ 그 외 모듈은 Optional/TBD)
- 과금 방향: **B2B 반복 결제(구독) 중심** + 필요 시 **Add-on(건당 결제)**

## 1) 제품/비즈니스 모델 (MVP 기준)

### 1.1 Tiered Pricing (초안)
- Guest(비회원): 일 3회 단일 검색 + 상세 차트 블러
- Free(무료 회원): 일 10회 단일 검색 + 성장 추이 일부 공개 + 리스트/폴더 제한
- Pro(유료 구독): 무제한 검색 + Mass Scan + PDF 보고서 + 섭외메일 추출
- Enterprise: 별도 문의(나중)

> Pro 가격(29,000 vs 49,000), 연간 플랜 여부는 **미정(오픈 질문)**

### 1.2 전환 트리거(초안)
- 검색 3회 후: “더 깊은 성장 추이 데이터를 보시겠습니까? (회원가입)”
- CSV 업로드 시: “100명 전수 조사를 5초 만에 끝내려면? (결제)”
- 보고서 출력 시: “대표님께 바로 보낼 수 있는 깔끔한 PDF 보고서 만들기 (결제)”

## 2) IA (Information Architecture)

### 2.1 Left Sidebar (Instagram Web Style)
- Home: 카테고리별 실시간 랭킹 피드 (뷰티/테크/육아 등)
- Search: 단일 인플루언서 상세 분석 (ID/URL 입력)
- Explore: 제품 카테고리별 추천 인플루언서 리스트
- Lists: 저장한 협업 후보군 폴더
- (Optional) Mass Scan: 엑셀/CSV 업로드 결과 다운로드 (유료)
- Settings: 요금제/프로필/로그아웃

### 2.2 3-Column Layout
- Left: 고정 메뉴
- Center: 결과/대시보드
- Right: 최근 검색, 남은 쿼터, 업그레이드 CTA

## 3) 핵심 로직 (산식 요약)

- ER(Engagement Rate): [(최근 12개 게시물 좋아요+댓글 합) / (팔로워 수 * 12)] * 100
- Fit Score: (카테고리 키워드 매칭 비율*0.7) + (해당 카테고리 게시물 평균 ER 지수*0.3)
- Growth Trend: 팔로워 Daily Δ 기반 선형 회귀로 30일 예측, 급증 시 Bot 의심 경고

## 4) 데이터 수집 (MVP)
- 1차: Apify Instagram Scraper API
- 2차(백업): RapidAPI 인스타그램 엔드포인트
- 캐싱: 동일 계정 재검색 시 24시간 캐시 우선 반환

## 5) Paywall / Quota 정책 (MVP)
- 비회원: 3회/일 단일 검색, 상세 차트 블러
- 무료회원: 10회/일 단일 검색, 성장 추이 공개, 폴더 3개 제한
- Pro: 무제한 + Mass Scan + PDF + 섭외메일

> 쿼터는 “가치 체감 직전”에 소진되도록 조정(전환 시점 관리)

## 6) 결제/권한 (Creem)

### 6.1 결제 플로우 (Hosted Checkout)
1) (서버) `/v1/checkouts` 생성 → `checkout_url` 받기
2) (클라) `checkout_url`로 리다이렉트
3) 결제 완료 후 `success_url`로 리다이렉트(UX용)
4) (서버) **Webhook**으로 최종 권한 부여/회수(정합성)

### 6.2 Webhook 권장 설계 (Next.js App Router)
- 엔드포인트: `app/api/webhook/creem/route.ts`
- 검증: `creem-signature` HMAC-SHA256
- 콜백: `onGrantAccess`, `onRevokeAccess` 중심으로 권한 관리 단순화

### 6.3 Pro(구독) + Add-on(건당) 전략
- Pro: recurring product 1개(월/연)
- Add-on: onetime product 1~N개 (예: PDF/화이트라벨, 특정 카테고리 DB 다운로드)

## 7) 기술 스택
- Front/Full: Next.js 14(App Router), Tailwind, shadcn/ui
- Backend: Supabase(Auth/DB/RLS)
- Hosting: Vercel
- Billing: Creem

## 8) DB 스키마 (MVP)
- User: id, email, plan_level, plan_expires_at, search_quota_daily, quota_reset_at,
        creem_customer_id, creem_subscription_id
- InfluencerCache: username, profile_data_json, last_updated_at
- CampaignList: user_id, list_name, influencer_ids_array
- (권장) PaymentTransaction: provider, provider_tx_id, status, amount, currency

## 9) 오픈 질문(추가 파일/결정 필요)
1) Pro 가격 확정(29,000 vs 49,000) + 연간 플랜 여부
2) Creem 결제 통화(KRW vs USD) 및 지원 여부
3) “보고서/PDF/화이트라벨/대량 분석/다운로드”를
   - 구독 포함으로 할지
   - Add-on(건당)로 팔지
4) 권한 회수 정책: 취소/만료 시 즉시 회수 vs 결제기간 종료 후 회수
5) 환불/고객지원 정책 페이지 문구(심사/운영 대응)

---

이 문서는 v4이며, Creem 연동(Checkout + Webhook + 구독 이벤트)을 반영했습니다.



## 6.z) 수익모델 v7 (1인 개발·초고속 MVP: **Pro 1개만** 운영)
### 목표
- 결제/권한/예외처리 최소화: **Creem 상품 1개(구독)**만 구현
- 원가/차단 리스크 방어: “무제한” 금지 → **포함량(하드 리밋)**으로 통제

### 상품 구성(최소 SKU 1개)
1) 🚀 **Infzpop Pro (Monthly Subscription)** — **$14.99 / month**
- 포함: Home/Search/Explore/Lists + L1(딥분석) 해제 + 📤 CSV Export(v1 1종)
- 포함량(하드 리밋, DB 카운팅):
  - 🔓 Detail unlock: **100 / month**
  - 📤 CSV export: **30 / month**
  - 📁 Lists: **10개**, 리스트당 **100명**
- 취소 정책: **cancel_at_period_end** (결제 기간 종료일까지 이용 유지)


### MVP에서 제외(명확히 제외)
- Mass Scan(대량 CSV 업로드) + 크레딧/애드온
- Team/Seat billing
- Annual plan
- PDF/화이트라벨
- “Unlimited” 문구


## 12.z) v7에서 확정 필요(값만 주면 됨)
- Creem Pro 구독 product_id (test/prod)
- 성공/취소 리다이렉트 URL
- CSV Export v1 컬럼(12개 추천안 확정)



---

## v8 변경사항 요약 (가격 $14.99 반영)
- Pro 가격을 **$14.99/월**로 변경.
- 가격 하향에 따라 기본 포함량(하드 리밋)을 비용/리스크 관점에서 보수적으로 조정:
  - Detail unlock 100/월, CSV export 30/월, Lists 10개, list item 100명.
- 위 수치는 모두 ENV로 상향/하향 가능.



---

# Access Control & UX Logic (v9: Trial 제거, Member=상세 열람, Pro=Export)

## States
- **Guest(비회원)**: 랭킹/프로필 스냅샷 열람 가능, 상세 전개 불가
- **Member(회원/무료)**: 상세 전개 가능(기본 정보), **Pro 전용 고급 정보는 블러/잠금**, Export 불가(구독 유도 모달)
- **Pro(구독)**: 상세 전개 + Export(CSV/PDF) 가능

## Pages & Actions (MVP 최소 라우트)
1) **Landing `/`**
   - 종합랭킹 요약 섹션(Top N)
   - “더보기” → `/ranking`
   - 인물 클릭 → `/p/[id]`

2) **Ranking `/ranking`** (테이블)
   - 정렬/필터 토글 → 드롭다운
   - 인물 row 클릭 → `/p/[id]`
   - 고급 필터(ER 구간/성장률/리스크 등)는 Member/Pro만 활성화(Guest는 비활성/잠금 UI)

3) **Profile `/p/[id]`**
   - 기본 스냅샷(요약) 섹션은 모두에게 노출
   - “더보기(상세)” 클릭:
     - Guest: 회원가입/로그인 팝업
     - Member/Pro: accordion/tab으로 “세부 개인 페이지” 전개
   - “고급 정보(블러 해금)” 섹션(상세 내부):
     - Member: 블러 처리 + “Pro로 해금” 버튼 → 구독 모달
     - Pro: 블러 해금(전체 표시)
- “내보내기(CSV/PDF)” 버튼(상세 하단):
     - Member: 구독 유도 모달 → “Subscribe($14.99/mo)” → Creem Checkout
     - Pro: 즉시 Export 실행

## Export (v9: CSV + Rich PDF, Notion 제외)
- **CSV**: 단일 프로필 1건 Export(엑셀용)
- **PDF (Rich)**: “돈값” 느낌을 위해 최대한 풍성한 리포트 형태로 구성(단, 템플릿은 고정)

### Rich PDF 구성(권장: 2~3 pages, 템플릿 고정)
- 표지/헤더: 프로필 사진, 핸들, 카테고리, 업데이트 시각
- 핵심 KPI 카드: followers, ER, avg likes/comments, growth(있으면), fit_score, risk_flags
- 랭킹 맥락: 전체 랭킹 내 위치(있으면) + 유사 카테고리 평균 대비
- 콘텐츠 섹션: 최근 게시물 Top 6~9 (썸네일 + likes/comments/date) *(가능한 범위 내)*
- 메모/태그(있으면): 내부 태그/리스트명
- 각주: 데이터 출처/정확도 한계 고지

### 구현 난이도 낮추는 방식(1인 MVP 권장) — **A안(서버 PDF 생성) 확정**
- **이미지(프로필/썸네일)는 최초 조회 시 Supabase Storage로 캐시**(same-origin) → PDF 생성 시 CORS 문제 최소화
- PDF 생성은 **서버에서** 생성한다(Next.js Route Handler).
- 구현 스택(권장): `@react-pdf/renderer`로 고정 템플릿 PDF 생성 + 캐시된 이미지(Supabase Storage) 사용.
- Route: `GET /api/export/profile/{profileId}?format=pdf` → `application/pdf` 응답.

## Events (최소)
- `view_landing`, `view_ranking`, `sort_apply`, `filter_apply`
- `view_profile`, `click_more`
- `auth_modal_open`, `subscribe_click`, `checkout_redirect`
- `export_click_csv`, `export_click_pdf`, `export_success`, `export_limit_blocked`



## Quotas (v9)
- Member: Export 불가
- Pro: 월 Export 한도 적용(ENV로 조절)
  - CSV export: 30 / month
  - PDF export: 10 / month (PDF 생성 비용/시간 방어용)



## Pro 전용 ‘블러 해금’ 고급 정보(추천: 체감가치↑ / 구현난이도↓)
> 원칙: **추가 데이터 수집 없이도** “기존 지표의 조합/비교/맥락”으로 가치를 만든다. (허위/조작은 금지)

- 🧮 **Quality Score Pack**: ER 품질지수(저가 계정/이상치 보정), 댓글-좋아요 비율, 저장/공유 추정치(가능 시)
- 🧭 **Category Benchmark**: 동일 카테고리 평균 대비(ER/성장/콘텐츠 빈도) 퍼센타일/등급
- 🧨 **Brand Safety / Risk Flags 상세**: 광고 비중 추정, 급격한 팔로워 스파이크, 참여 급락 구간(탐지 규칙 요약)
- 💰 **Sponsored Post Density(추정)**: 최근 N개 중 광고성/협찬 비율(규칙 기반)
- 📈 **Trend Panel**: 30/90일 추세(가능한 범위에서) + “최근 10개 콘텐츠 성과 분포”
- 🎯 **Fit 이유(Explainability)**: fit_score를 만든 상위 3~5개 근거(키워드/카테고리/콘텐츠 패턴)
- 🧩 **Lookalike Suggestions**: 유사 계정 3~5개(같은 카테고리/유사 지표) *(가능한 범위 내)*
- 🧾 **캠페인 활용 가이드(자동 생성 텍스트)**: “이 크리에이터를 이렇게 쓰면 좋다” 3줄(템플릿 기반)

⚠️ 개인정보/비공개 정보(연락처/메일/주소 등)를 임의 수집·노출하는 기능은 MVP에서 제외(공개 프로필에 명시된 정보만 표시).



---

# Brand Insight (Landing Section + Brands Module) (v11)

## 목표
- “지금 광고 집행이 늘어난 브랜드”를 빠르게 보여주는 B2B 신호 제공
- 1인 MVP 기준: 추가 크롤링 최소화(캡션 @멘션 + #해시태그(사전 매핑) 기반 집계)

## Landing `/` 섹션: Brand Insight
- 카드/테이블 2블록:
  1) **Brand Ranking Top N** (정렬/필터 지원)
  2) **Rising Brands Top N** (최근 7일 vs 이전 7일 급상승)

### Guest(비회원) 로직
- Landing Brand Insight: Top N 열람 + 정렬/필터 가능
- “더보기” → `/brands`
- `/brands`에서 “더보기(더 로드)” 클릭 시: **회원가입 모달**
- 브랜드 클릭 → `/b/[id]` (브랜드 스냅샷 열람 가능)
- `/b/[id]`에서 “더보기(세부)” 클릭 시: **회원가입 모달**

### Member(무료) 로직
- `/brands`에서 더보기로 전체 랭킹 이어서 탐색 가능
- `/b/[id]`에서 “더보기(세부)”로 세부 브랜드 프로필 전개 가능
- **Export(CSV/PDF)** 클릭 시: **결제 모달(구독 유도)**
- **Advanced Insights(블러)** 섹션은 잠금(카드 클릭/해금 버튼 → 결제 모달)

### Pro(구독) 로직
- `/b/[id]`에서 Advanced Insights 블러 해금
- Export(CSV/PDF) 즉시 실행(서버 PDF A안)

## Brands Routes (추가)
- `/brands`: 브랜드 랭킹 전체(테이블)
- `/b/[id]`: 브랜드 프로필(스냅샷 + 세부 + Advanced Insights + Export)

## Brand Ranking 정렬/필터(권장 최소)
- 정렬: `mentions`, `unique_creators`, `engagement_weighted`, `rising`
- 필터: `category`(제품 카테고리)

## Pro 전용 ‘블러 해금’ Advanced Insights (브랜드용)
- **Weighted Brand Score**(가중치 점수) + 산식 근거 요약
- **Creator Mix**(상위 크리에이터 10명 + 규모 분포)
- **Sponsored Density(추정)**(최근 N개 광고성 비중)
- **Trend Panel**(7/14/30일 추세)
- **Top Posts Grid**(썸네일 6~12개 + 지표)
- **Category Benchmark**(카테고리 내 퍼센타일/등급)
- **Competitive Set**(경쟁 브랜드 3~5개 제안)

## Export (브랜드용)
- CSV: 브랜드 KPI + 기간별 지표 + 상위 크리에이터 일부
- PDF(Rich): 로고/대표 이미지(가능 시) + KPI 카드 + Trend + Top creators + Top posts grid + 각주
