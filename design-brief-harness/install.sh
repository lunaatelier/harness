#!/bin/bash
# ============================================
# design-brief-harness 설치 스크립트
# 사용법: bash install.sh /내/프로젝트/경로
# ============================================
set -e
PROJECT_DIR="${1:-.}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "🎨 Design Brief 하네스 설치"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "설치 경로: $(cd "$PROJECT_DIR" 2>/dev/null && pwd || echo "$PROJECT_DIR")"
echo ""

mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR"

cp "$SCRIPT_DIR/CLAUDE.md" .
echo "✅ CLAUDE.md"

# claude-config → .claude 변환
mkdir -p .claude
cp -r "$SCRIPT_DIR/claude-config/"* .claude/
echo "✅ .claude/ (settings.json, commands, skills, agents)"

mkdir -p docs
cp "$SCRIPT_DIR/docs/design-brief.md" docs/
echo "✅ docs/design-brief.md"

mkdir -p reference
echo "✅ reference/"

# .gitignore
if [ ! -f .gitignore ]; then
  echo ".claude/settings.local.json" > .gitignore
  echo "node_modules/" >> .gitignore
  echo ".env" >> .gitignore
  echo "✅ .gitignore 생성"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ 설치 완료!"
echo ""
echo "다음 단계:"
echo "  1. CLAUDE.md 열어서 [프로젝트명] 수정"
echo "  2. reference/ 에 레퍼런스 이미지 넣기 (선택)"
echo "  3. claude 실행"
echo "  4. /init-design 입력"
echo ""
