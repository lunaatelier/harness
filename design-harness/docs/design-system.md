# 디자인 시스템

> 이 문서는 `/gen-docs` 커맨드로 자동 생성/업데이트됩니다.
> 컴포넌트 구현 후 `/gen-docs` 실행 시 최신 상태로 갱신됩니다.

---

## 디자인 토큰

### 색상 (`--color-*`)

| 변수명 | 값 | 용도 |
|---|---|---|
| --color-bg-primary | #ffffff | 주요 배경 |
| --color-bg-secondary | #f9fafb | 보조 배경 |
| --color-text-primary | #111827 | 주요 텍스트 |
| --color-text-secondary | #6b7280 | 보조 텍스트 |
| --color-border-default | #e5e7eb | 기본 보더 |
| --color-brand-primary | #3b82f6 | 브랜드 메인 |
| --color-status-success | #22c55e | 성공 |
| --color-status-error | #ef4444 | 에러 |

### 간격 (`--spacing-*`)

| 변수명 | 값 |
|---|---|
| --spacing-xs | 4px |
| --spacing-sm | 8px |
| --spacing-md | 12px |
| --spacing-lg | 16px |
| --spacing-xl | 24px |

### 타이포그래피 (`--font-*`)

| 변수명 | 값 |
|---|---|
| --font-size-xs | 12px |
| --font-size-sm | 14px |
| --font-size-md | 16px |
| --font-size-lg | 18px |
| --font-size-xl | 20px |
| --font-weight-regular | 400 |
| --font-weight-medium | 500 |
| --font-weight-bold | 700 |
| --line-height-normal | 1.5 |

### 모서리 (`--radius-*`)

| 변수명 | 값 |
|---|---|
| --radius-sm | 4px |
| --radius-md | 8px |
| --radius-lg | 12px |
| --radius-full | 9999px |

### 기타

| 변수명 | 값 | 용도 |
|---|---|---|
| --shadow-sm | 0 1px 3px ... | 카드 기본 그림자 |
| --opacity-disabled | 0.4 | 비활성 상태 |
| --duration-normal | 200ms | 기본 전환 속도 |
| --z-index-modal | 400 | 모달 레이어 |

---

## 컴포넌트 목록

> 컴포넌트 구현 시 자동으로 추가됩니다.

| 컴포넌트 | 경로 | 상세 문서 |
|---|---|---|
| — | — | — |

---

## 사용 원칙

1. 색상은 반드시 `var(--color-*)` 사용 (hex 직접 입력 금지)
2. 간격은 반드시 `var(--spacing-*)` 사용 (px 직접 입력 금지)
3. 폰트는 반드시 `var(--font-*)` 사용
4. Figma Variables가 source of truth — 불일치 시 코드를 Figma에 맞춤
