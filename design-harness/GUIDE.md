# Design Harness 가이드

> Figma → Code 자동화 하네스 구성 및 활용 가이드

---

## 설치

```bash
bash install.sh /내/프로젝트/경로
```

설치 시 자동으로 실행되는 것:
1. React + TypeScript 프로젝트 초기화
2. npm install (의존성 설치)
3. 하네스 파일 복사 (토큰, 커맨드, showcase 등)

> ⚠️ **하네스는 반드시 가장 먼저 설치할 것**
> 디자인 확인, 피그마 변수 등록 등 어떤 작업보다 앞에 와야 한다.
> 이후에 설치하면 `CLAUDE.md`, `docs/` 등 기존 작업 파일이 덮어씌워진다.

### 올바른 작업 순서

```
1. 하네스 설치 (React 초기화 + 하네스 파일 자동 세팅)
2. CLAUDE.md 프로젝트명 수정
3. Figma MCP 연결 확인 (/mcp)
4. 디자인 확인
5. 피그마 변수 등록 + 토큰 생성
```

---

## 케이스별 사용법

| 케이스 | 명령 |
|---|---|
| 신규 프로젝트 토큰 생성 | `"Figma Variables 읽어서 토큰 만들어줘 [URL]"` |
| 화면/컴포넌트 구현 | `"구현해줘 [Figma URL]"` |
| 토큰 변경 반영 | `/check-tokens [Figma URL]` |
| 하드코딩 검사 | `"디자인 검사해줘"` |
| Figma 원본 비교 + 전체 QA | `"QA 진행해줘"` |
| 서브페이지 생성 | `"구현해줘 [Figma URL]"` |
| 컴포넌트 문서 생성 | `/gen-docs Button` |
| 전체 디자인 시스템 문서 갱신 | `/gen-docs` |
| Showcase 페이지 확인 | `"개발 서버 실행해줘"` → 브라우저에서 `localhost:[포트]/` |

---

## 파일 구성

### 루트

| 파일 | 역할 |
|---|---|
| `install.sh` | 프로젝트에 하네스 설치하는 스크립트 |
| `CLAUDE.md` | 프로젝트 전용 규칙 (토큰 원칙, 파일 구조, 명령어) |
| `GUIDE.md` | 이 파일. 구성 및 활용 가이드 |
| `figma-code-connect.json` | Figma 컴포넌트 ↔ 코드 컴포넌트 매핑 |

---

### `claude-config/` → 설치 시 `.claude/` 로 복사됨

#### `agents/` — 자동 위임 에이전트

| 파일 | 트리거 | 역할 |
|---|---|---|
| `figma-implementer.md` | "구현해줘 [URL]" | Figma → 코드 3파일 + MD 문서 생성 |
| `token-checker.md` | "/check-tokens" | Figma Variables ↔ CSS 토큰 비교 |
| `design-reviewer.md` | "디자인 검사해줘" | 하드코딩 탐지 + 위반 보고 |
| `qa-reporter.md` | "QA 진행해줘" | 빌드/타입/테스트/Figma 비교 전체 검사 |

#### `commands/` — 슬래시 커맨드

| 파일 | 커맨드 | 역할 |
|---|---|---|
| `implement-figma.md` | `/implement-figma` | Figma → 코드 구현 |
| `check-tokens.md` | `/check-tokens` | 토큰 동기화 확인 |
| `design-audit.md` | `/design-audit` | 디자인 검사 |
| `gen-docs.md` | `/gen-docs (컴포넌트명)` | MD 문서 생성 (단일/전체) |

#### `hooks/` — 자동 실행 훅

| 파일 | 역할 |
|---|---|
| `check-design-tokens.mjs` | 파일 저장 시 하드코딩 색상 감지 |
| `notify.mjs` | 작업 완료 시 알림 |
| `protect-files.mjs` | `.env` 등 민감 파일 쓰기 차단 |

#### `skills/` — 재사용 로직

| 파일 | 역할 |
|---|---|
| `sync-tokens/SKILL.md` | 토큰 비교 로직 |
| `verify-design/SKILL.md` | 하드코딩 검증 로직 |

#### 기타

| 파일 | 역할 |
|---|---|
| `CLAUDE.md` | Claude 작업 원칙 (7단계 프로세스, 금지 사항) |
| `settings.json` | 훅 실행 설정 + 파일 보호 권한 |

---

### `scripts/`

| 파일 | 실행 시점 | 역할 |
|---|---|---|
| `check-design-tokens.sh` | 파일 저장할 때마다 자동 | 하드코딩 색상/간격 감지 → Claude에 피드백 |

---

### `src/tokens/`

Figma Variables에서 추출한 값을 CSS 변수로 저장. 코드에서 `var(--*)` 형태로 사용.

| 파일 | 역할 | Figma 지원 |
|---|---|---|
| `index.css` | 전체 토큰 파일 import | — |
| `colors.css` | 색상 변수 | ✅ |
| `spacing.css` | 간격 변수 | ✅ |
| `typography.css` | 폰트/크기/굵기/행간 | ✅ |
| `radius.css` | 모서리 둥글기 | ✅ |
| `shadow.css` | 그림자 | ⚠️ 코드 직접 관리 |
| `opacity.css` | 투명도 | ✅ |
| `duration.css` | 애니메이션 시간/이징 | ⚠️ 코드 직접 관리 |
| `zindex.css` | 레이어 순서 | ⚠️ 코드 직접 관리 |

> ⚠️ 표시 토큰은 Figma Variables에서 자동으로 못 읽어옴 — 코드에서 직접 관리

---

### `src/`

| 파일 | 역할 |
|---|---|
| `showcase.tsx` | 구현된 컴포넌트 시각 확인 페이지 (`npm run dev` 후 `/showcase` 에서 확인) |

---

### `docs/`

| 파일/폴더 | 역할 |
|---|---|
| `design-tokens.md` | Figma 변수명 ↔ CSS 변수명 매핑 테이블 |
| `design-system.md` | 전체 토큰 + 컴포넌트 통합 문서 (설계 공유용) |
| `components/` | 컴포넌트 구현 시 자동 생성되는 개별 MD 문서 |

---

## 컴포넌트 구현 시 생성되는 파일 세트

```
src/components/ui/Button/
├── Button.tsx          ← 토큰 기반 컴포넌트
├── Button.test.tsx     ← Vitest 테스트
└── index.ts            ← barrel export

docs/components/
└── Button.md           ← Props/토큰/사용 예시/Figma URL
```

---

## 토큰 사용 원칙

```css
/* ❌ 금지 */
color: #3b82f6;
padding: 16px;
font-size: 14px;

/* ✅ 올바른 방식 */
color: var(--color-brand-primary);
padding: var(--spacing-lg);
font-size: var(--font-size-sm);
```

Figma Variables가 source of truth — 불일치 시 코드를 Figma에 맞춤.
