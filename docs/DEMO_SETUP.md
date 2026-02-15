# Infzpop 웹 데모 — 0단계 설정 가이드

실행 가능한 데모까지 **순서대로** 진행하는 방법입니다.

---

## 0-1. Supabase 프로젝트 준비

1. [Supabase Dashboard](https://supabase.com/dashboard)에서 프로젝트 생성(또는 기존 사용).
2. **Settings → API**에서 확인:
   - `Project URL` → `.env.local` 의 `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (서버 전용, 노출 금지)

---

## 0-2. 마이그레이션 적용

로컬/스테이징 DB에 스키마 적용:

```bash
# Supabase CLI 설치 후 (미설치 시 https://supabase.com/docs/guides/cli)
npx supabase link --project-ref <YOUR_PROJECT_REF>
npx supabase db push
```

또는 **Supabase Dashboard → SQL Editor**에서  
`supabase/migrations/001_initial_schema.sql` 내용을 복사해 실행.

---

## 0-3. 환경 변수

프로젝트 루트에 `.env.local` 생성 후 `.env.local.example` 참고해 채우기.

| 변수 | 용도 |
|------|------|
| `NEXT_PUBLIC_BASE_URL` | 앱 URL (로컬: `http://localhost:3000`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | 서버 전용(웹훅·시드·쿼터 등) |
| `CREEM_API_KEY` | Creem 결제 API (데모는 test 키) |
| `CREEM_WEBHOOK_SECRET` | Creem 웹훅 서명 검증 |
| `CREEM_ENV` | `test` / `prod` |
| `CREEM_PRODUCT_PRO_ID` | Pro 상품 ID |
| `SEED_SECRET` | 시드 API 호출 시 사용할 비밀값 (임의 문자열) |

---

## 0-4. 시드 데이터 넣기 (데모용)

DB에 인플루언서 캐시가 비어 있으면 앱은 mock 데이터를 사용합니다.  
**Supabase 우선 조회**를 쓰려면 시드 실행:

```bash
# 시드 API 호출 (서버 실행 중일 때)
curl -X POST "http://localhost:3000/api/admin/seed" \
  -H "x-seed-key: YOUR_SEED_SECRET"
```

`YOUR_SEED_SECRET` 은 `.env.local` 의 `SEED_SECRET` 과 동일하게 설정.

- 성공 시: `influencer_cache` 테이블에 mock 인플루언서들이 들어갑니다.
- 이후 랭킹/검색/프로필은 DB를 먼저 보고, 없을 때만 mock을 사용합니다.

---

## 0-5. 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

---

## 체크리스트

- [ ] Supabase 프로젝트 생성·키 확인
- [ ] 마이그레이션 적용 (`db push` 또는 SQL 실행)
- [ ] `.env.local` 설정 (Supabase + Creem + `SEED_SECRET`)
- [ ] `npm run dev` 후 시드 API 호출
- [ ] 회원가입/로그인 → 랭킹·검색·프로필 동작 확인
- [ ] Settings에서 Upgrade → 결제 플로우(테스트) → 성공 후 Pro 반영 확인
