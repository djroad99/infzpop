# Infzpop Claude Context (v11)

## 우선순위 규칙(충돌 시)
**Infzpop_Spec_v11_0214.json > Infzpop_Cursor_Prompt_v11_0214.txt > Infzpop_Cursor_Pack_v11_0214.md > (사전 규칙/플레이북 문서)**

## 파일 역할(반드시 이렇게 해석)
- **Infzpop_Spec_v11_0214.json**: 단일 진실(SSOT). 기능/권한/라우트/쿼터/결제 규칙의 “정답”.
- **Infzpop_Cursor_Prompt_v11_0214.txt**: 구현 지시서. Next.js/Supabase/Vercel 기준의 코드 작업 순서/제약.
- **Infzpop_Cursor_Pack_v11_0214.md**: 기획/UX/정책 설명서. 화면 흐름과 의사결정 배경(참고).
- **사전 규칙/플레이북 문서**: 전략 참고서(컨설팅 프레임). 스펙과 충돌 시 적용 금지.

## 현재 결정 요약
- 가격: Pro $14.99/month (단일 SKU)
- 상태: Guest / Member(무료) / Pro(구독)
- Member: 상세 열람 가능(기본), 고급 인사이트(블러) + Export는 Pro 전용
- Export: CSV + 서버 PDF(A안, @react-pdf/renderer)
- 신규: Landing에 **Brand Insight** 섹션, /brands, /b/[id] 추가
