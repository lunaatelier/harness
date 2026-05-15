컴포넌트 MD 문서를 생성합니다.

## 사용법
- `/gen-docs Button` → docs/components/Button.md 단일 생성
- `/gen-docs` → 전체 컴포넌트 스캔 후 docs/design-system.md 통합본 생성

## 절차 (단일 컴포넌트)
1. `src/components/ui/[Name]/[Name].tsx` 읽어 Props 인터페이스 분석
2. `docs/design-tokens.md`에서 해당 컴포넌트에 사용된 토큰 확인
3. `figma-code-connect.json`에서 Figma URL 확인
4. `docs/components/[Name].md` 생성:
   - 컴포넌트명 + 한 줄 설명
   - Figma 원본 URL
   - 사용 토큰 목록
   - Props 테이블 (이름 / 타입 / 기본값 / 설명)
   - 사용 예시 코드
   - variant 목록

## 절차 (전체 — 인자 없을 때)
1. `src/components/ui/` 전체 스캔
2. 각 컴포넌트 분석
3. `docs/design-system.md` 통합본 생성:
   - 토큰 전체 목록 (colors / spacing / typography / radius / shadow 등)
   - 컴포넌트 목록 + 간단한 설명
   - 각 컴포넌트 Props 요약
   - 사용 예시

$ARGUMENTS
