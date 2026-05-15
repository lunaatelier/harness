# 프로젝트: [프로젝트명]

## 목적
고객사 컨펌용 프로토타입 제작을 위한 디자인 기준서(design-brief.md) 생성.
생성된 MD는 v0에서 화면 생성 시 첫 메시지에 붙여넣어 사용.

## 디렉토리 구조
- `reference/` — 레퍼런스 이미지 및 메모
- `docs/design-brief.md` — 생성된 디자인 기준서

## 사용 흐름
1. `reference/`에 참고 이미지/메모 넣기 (선택)
2. `/init-design` 실행 → Q&A → `docs/design-brief.md` 생성
3. v0 새 세션 시작 → design-brief.md 전체 붙여넣기 → 화면 요청

## 규칙
- 폰트: Pretendard 고정 (변경 불가)
- 하드코딩 색상값 사용 가능 (Phase 1은 엄격한 토큰 관리 없음)
- design-brief.md는 20~30줄 이내로 유지 (v0 컨텍스트 최적화)
- 서비스 설명/타겟 사용자는 설계 MD에 있으므로 design-brief.md에 포함하지 않음
