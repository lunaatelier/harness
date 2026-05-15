# Design Brief Harness 가이드

> 고객사 컨펌용 프로토타입 제작을 위한 디자인 기준서 생성 도구.
> v0에서 일관된 화면을 만들기 위한 design-brief.md를 생성합니다.

---

## 이 하네스가 하는 일

디자인이 없는 상태에서 v0로 프로토타입을 만들 때,
화면마다 색상/폰트/라운드/간격이 제각각 나오는 문제를 해결합니다.

```
레퍼런스 이미지 + Q&A 2개
        ↓
  design-brief.md 자동 생성
        ↓
  v0 첫 메시지에 붙여넣기
        ↓
  모든 화면이 동일한 스타일로 생성
```

---

## 설치

```bash
bash install.sh /내/프로젝트/경로
```

설치 후:
1. `CLAUDE.md` 열어서 `[프로젝트명]` 수정
2. `claude` 실행

---

## 파일 구조

```
프로젝트/
├── CLAUDE.md                         ← 프로젝트 전용 규칙
├── GUIDE.md                          ← 이 파일
│
├── reference/                        ← 레퍼런스 보관 폴더
│   ├── images/                       ← 참고 사이트 스크린샷
│   └── notes.md                      ← 마음에 든 부분 메모 (선택)
│
├── docs/
│   └── design-brief.md               ← /init-design으로 자동 생성되는 기준서
│
└── .claude/                          ← Claude Code 설정 (install.sh가 자동 생성)
    ├── CLAUDE.md                     ← Claude 작업 원칙
    ├── settings.json                 ← 훅/권한 설정
    ├── agents/
    │   └── brief-generator.md        ← Q&A + 레퍼런스 분석 에이전트
    ├── commands/
    │   └── init-design.md            ← /init-design 슬래시 커맨드
    └── skills/
        └── gen-brief/SKILL.md        ← 느낌별 토큰 기본값 로직
```

---

## 각 파일 역할

### `reference/`
레퍼런스를 넣어두는 폴더. `/init-design` 실행 시 자동으로 읽어서 분석함.

- **images/** — 마음에 드는 사이트 스크린샷을 넣어두면 색상/톤/레이아웃을 분석해줌
- **notes.md** — 스크린샷 외에 텍스트로 메모하고 싶은 것 (선택)

### `docs/design-brief.md`
`/init-design` 실행 후 자동 생성되는 디자인 기준서.
v0 새 세션 시작 시 이 파일 전체를 복사해서 첫 메시지에 붙여넣으면 됨.

### `.claude/agents/brief-generator.md`
`/init-design` 실행 시 자동으로 동작하는 에이전트.
레퍼런스 분석 → Q&A → 토큰 도출 → MD 생성까지 담당.

### `.claude/commands/init-design.md`
`/init-design` 슬래시 커맨드 정의 파일.

### `.claude/skills/gen-brief/SKILL.md`
느낌(A/B/C/D) 선택에 따른 색상/라운드/간격/그림자 기본값이 정의된 파일.

### `.claude/settings.json`
민감 파일(.env 등) 쓰기 차단, 알림 설정.

---

## 사용 흐름

### Step 1 — 레퍼런스 수집 (선택)

마음에 드는 사이트가 있으면 스크린샷을 찍어서 `reference/images/`에 넣기.
없으면 건너뛰어도 됨.

```
reference/
└── images/
    ├── 토스_메인.png
    └── 카카오_대시보드.png
```

### Step 2 — /init-design 실행

```
/init-design
```

Claude가 질문 2개를 순서대로 물어봄.

**레퍼런스 있을 때**
```
Q1. 어떤 느낌으로 만들고 싶어?
    A. 깔끔하고 단정한
    B. 세련되고 고급스러운
    C. 친근하고 부드러운
    D. 강하고 임팩트 있는

Q2. [레퍼런스 분석 결과 보여줌]
    이 방향으로 맞아? 수정할 부분 있으면 말해줘.
```

**레퍼런스 없을 때**
```
Q1. 어떤 느낌으로 만들고 싶어? (A/B/C/D)

Q2. 메인 컬러 방향이 있어?
    (없으면 Q1 기준으로 추천해줄게)
```

### Step 3 — 토큰 컨펌

Claude가 도출된 토큰 값을 보여줌. 맞으면 OK, 수정하고 싶으면 말하면 됨.

```
📋 도출된 토큰
━━━━━━━━━━━━━
메인 컬러: #1e293b
포인트: #3b82f6
배경: #ffffff
라운드: 4px
...
이대로 생성할까?
```

### Step 4 — design-brief.md 자동 생성

컨펌하면 `docs/design-brief.md` 자동 생성.

### Step 5 — v0에서 화면 생성

```
① v0 새 세션 시작
② docs/design-brief.md 전체 복사
③ v0 첫 메시지에 붙여넣기 + "로그인 화면 만들어줘"
④ 같은 세션에서 계속 요청
   "다음은 대시보드 만들어줘"
   "회원가입 화면도 만들어줘"
```

---

## 느낌별 디자인 방향

| 선택 | 라운드 | 간격 | 색상 톤 | 그림자 |
|---|---|---|---|---|
| A. 깔끔하고 단정한 | 4px | 촘촘 | 무채색 + 포인트 1 | 얇고 은은 |
| B. 세련되고 고급스러운 | 0~2px | 넓게 | 다크 or 모노 | 없거나 강하게 |
| C. 친근하고 부드러운 | 16px | 여유있게 | 따뜻한 계열 | 부드럽게 |
| D. 강하고 임팩트 있는 | 0px | 촘촘 | 강한 대비 | 강하게 |

폰트: **Pretendard 고정 (변경 불가)**

---

## 생성되는 design-brief.md 예시

```markdown
# 프로젝트명 디자인 기준

## 디자인 방향
- 느낌: 깔끔하고 단정한
- 레퍼런스: 토스 스타일 (심플, 여백 활용)

## 스타일 토큰
- 메인 컬러: #1e293b
- 배경: #ffffff
- 서브 배경: #f8fafc
- 텍스트: #111827
- 서브 텍스트: #6b7280
- 보더: #e2e8f0
- 포인트: #3b82f6
- 폰트: Pretendard
- 본문: 16px / 행간 1.5
- 라운드: 4px
- 간격: 타이트 (4/8/16/24/40px 스케일)
- 그림자: 0 1px 3px rgba(0,0,0,0.08)

## 레이아웃
- GNB: 상단 고정
- 최대 너비: 1200px
- 반응형: O

## 공통 컴포넌트
- Header: 로고 + GNB + 우측 액션 버튼
- Footer: 링크 + 카피라이트
- 버튼: Primary(포인트색) / Secondary(아웃라인)
```

---

## v0 사용 팁

- 새 세션마다 MD를 붙여넣어야 일관성 유지됨
- 같은 세션에서 화면을 이어서 요청할수록 일관성이 높아짐
- MD는 30줄 이내 유지 (너무 길면 v0가 후반 화면에서 놓침)

---

## 전체 프로세스에서 이 하네스의 위치

```
[Phase 1 — 이 하네스]
레퍼런스 + Q&A → design-brief.md → v0 프로토타입 → 고객사 컨펌
        ↓
[Phase 2 — design-harness]
Figma 디자인 확정 → Figma Variables → CSS 토큰 → 컴포넌트 구현
```
