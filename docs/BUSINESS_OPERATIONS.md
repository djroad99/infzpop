# Infzpop — 실제 비즈니스 운영에 필요한 요소

웹 데모를 넘어 **실제 비즈니스 운영**을 할 때 점검·준비해야 할 항목입니다.

---

## 1. 결제·수익화

| 항목 | 내용 |
|------|------|
| **Creem 프로덕션** | `CREEM_ENV=prod`, Creem 대시보드에서 실 결제용 API 키·웹훅 URL·상품 ID 설정. 테스트 모드와 프로덕션 키 분리. |
| **웹훅 신뢰** | `/api/webhook/creem` 이 Creem에서만 호출되도록 서명 검증 유지. 배포 URL을 Creem에 등록. |
| **환불·이탈** | Creem 대시보드에서 환불 처리. 이탈 시 `subscription.expired` 등 웹훅으로 `users.plan_level` 복구 확인. |
| **가격·상품** | `CREEM_PRODUCT_PRO_ID` 및 상품 가격이 정책과 일치하는지 확인. |

---

## 2. 인프라·배포

| 항목 | 내용 |
|------|------|
| **환경 변수** | Vercel(또는 사용 중인 플랫폼)에 `.env.local.example` 기준 모든 변수 설정. `SUPABASE_SERVICE_ROLE_KEY`, `CREEM_WEBHOOK_SECRET`, `SEED_SECRET` 등 노출 금지. |
| **Supabase** | 프로덕션 프로젝트 사용, 마이그레이션 적용. 필요 시 연결 풀·읽기 리플리카 검토. |
| **도메인·SSL** | `NEXT_PUBLIC_BASE_URL` 를 실제 도메인으로. Creem 리다이렉트 URL도 해당 도메인 기준으로 등록. |

---

## 3. 데이터·정합성

| 항목 | 내용 |
|------|------|
| **인플루언서 캐시** | `influencer_cache` 갱신 주기·소스(Apify/RapidAPI/크롤러) 정책. TTL(`CACHE_TTL_HOURS`) 및 오래된 데이터 정리. |
| **브랜드** | `brand_dictionary` 시딩·업데이트 절차. 추후 브랜드 메트릭 캐시 테이블 도입 시 집계 파이프라인. |
| **백업** | Supabase 자동 백업 설정 확인. 중요 테이블(users, campaign_lists, payment_transactions) 백업·복구 절차. |

---

## 4. 보안·권한

| 항목 | 내용 |
|------|------|
| **RLS** | Supabase RLS 정책 유지. `users`, `campaign_lists`, `payment_transactions` 는 본인만 접근. |
| **검색·API** | `/api/search` 로그인 필수 유지. 필요 시 일일 쿼터(`search_quota_daily`)·Rate limit 적용. |
| **시드/관리** | `POST /api/admin/seed` 는 `SEED_SECRET` 없이 호출 불가. 운영 환경에서는 시드 호출 최소화 또는 비활성화. |
| **Export** | 프로필/브랜드 Export는 Pro 전용·월 한도 적용됨. 쿼터 초과 시 429 응답 유지. |

---

## 5. 법적·약관

| 항목 | 내용 |
|------|------|
| **이용약관** | 서비스 이용약관·정책 페이지 작성 및 푸터 등에서 링크. |
| **개인정보처리방침** | 수집 항목(이메일, 결제 식별자 등), 보관 기간, 제3자 제공(Creem, Supabase) 명시. |
| **결제·구독** | 구독 해지 방법, 환불 정책, 청구 주기 안내. |
| **인플루언서 데이터** | 데이터 출처·이용 목적·저작권 등 관련 문구 정리(필요 시 법률 자문). |

---

## 6. 모니터링·운영

| 항목 | 내용 |
|------|------|
| **에러 추적** | Vercel 로그 또는 Sentry 등으로 API/클라이언트 에러 수집. 웹훅 실패·결제 실패 알림. |
| **성능** | API 응답 시간·DB 쿼리 시간 모니터링. Export·검색 등 무거운 요청 최적화. |
| **쿼터 리셋** | `quota_month_reset_at`, `quota_reset_at` 기반 월/일 쿼터 리셋. Cron 또는 Supabase Edge Function 검토. |
| **CS** | 문의 채널(이메일/채팅), 환불·해지·버그 신고 대응 절차. |

---

## 7. 체크리스트 요약

- [ ] Creem 프로덕션 키·웹훅·상품 ID 설정
- [ ] 배포 환경 변수 전체 설정 및 비밀값 비노출
- [ ] 이용약관·개인정보처리방침·결제/구독 안내 게시
- [ ] Supabase 백업·RLS 확인
- [ ] 검색/Export 쿼터·권한 동작 확인
- [ ] 에러 모니터링·알림 설정
- [ ] 인플루언서 캐시 갱신·데이터 정책 수립

운영 규모가 커지면 **결제·개인정보 관련 법률 자문**과 **데이터 소스(Apify 등) 이용약관**도 확인하는 것이 좋습니다.
