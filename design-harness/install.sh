#!/bin/bash
# ============================================
# 하네스 설치 스크립트
# 사용법: bash install.sh /내/프로젝트/경로
# ============================================
set -e
PROJECT_DIR="${1:-.}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "🎨 Figma → Code 하네스 설치"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "설치 경로: $(cd "$PROJECT_DIR" 2>/dev/null && pwd || echo "$PROJECT_DIR")"
echo ""

mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR"

# React + TypeScript 초기화
echo "⚙️  React + TypeScript 프로젝트 초기화 중..."
npm create vite@latest . -- --template react-ts
echo "✅ React + TypeScript 초기화 완료"
echo ""

echo "📦 의존성 설치 중..."
npm install
echo "✅ npm install 완료"
echo ""

# Tailwind CSS 설치
echo "🎨 Tailwind CSS 설치 중..."
npm install tailwindcss @tailwindcss/vite
echo "✅ Tailwind CSS 설치 완료"
echo ""

# vite.config.js에 Tailwind 플러그인 추가
cat > vite.config.ts << 'EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
EOF
echo "✅ vite.config.ts 업데이트"

# src/index.css에 Tailwind + 토큰 import 추가
cat > src/index.css << 'EOF'
@import "tailwindcss";
@import './tokens/index.css';
EOF
echo "✅ src/index.css 업데이트"
echo ""

# 하네스 파일 복사
cp "$SCRIPT_DIR/CLAUDE.md" .
echo "✅ CLAUDE.md"

cp "$SCRIPT_DIR/figma-code-connect.json" .
echo "✅ figma-code-connect.json"

# claude-config → .claude 변환
mkdir -p .claude
cp -r "$SCRIPT_DIR/claude-config/"* .claude/
echo "✅ .claude/ (settings.json, commands, skills)"

cp -r "$SCRIPT_DIR/scripts" .
chmod +x scripts/*.sh
echo "✅ scripts/"

cp -r "$SCRIPT_DIR/docs" .
echo "✅ docs/"

mkdir -p src/tokens
cp "$SCRIPT_DIR/src/tokens/"* src/tokens/
echo "✅ src/tokens/"

mkdir -p src
cp "$SCRIPT_DIR/src/showcase.tsx" src/
echo "✅ src/showcase.tsx"

# App.jsx에 showcase 연결
cat > src/App.tsx << 'EOF'
import { Showcase } from './showcase'

function App() {
  return <Showcase />
}

export default App
EOF
echo "✅ src/App.tsx (showcase 연결)"

mkdir -p docs/components
echo "✅ docs/components/"

# .gitignore
if [ ! -f .gitignore ]; then
  echo ".claude/settings.local.json" > .gitignore
  echo "node_modules/" >> .gitignore
  echo "dist/" >> .gitignore
  echo ".env" >> .gitignore
  echo "✅ .gitignore 생성"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ 설치 완료!"
echo ""
echo "다음 단계:"
echo "  1. CLAUDE.md 열어서 [프로젝트명] 수정"
echo "  2. cd $(pwd) && claude"
echo "  3. Figma MCP 연결 (/mcp)"
echo "  4. Figma Variables 읽어서 토큰 생성"
echo ""
