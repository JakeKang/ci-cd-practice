#!/bin/bash

# Git 초기화 및 첫 커밋 스크립트
# 이 스크립트는 로컬에서 실행하여 Git 레포지토리를 설정합니다

set -e  # 에러 발생 시 스크립트 중단

echo "🚀 Git 레포지토리 초기화 시작..."

# Git 초기화 (이미 초기화되어 있을 수 있음)
if [ ! -d .git ]; then
  git init
  echo "✅ Git 레포지토리 초기화 완료"
else
  echo "ℹ️  Git 레포지토리가 이미 초기화되어 있습니다"
fi

# Git 설정 (필요시 사용자 이름/이메일 수정)
# git config user.name "Your Name"
# git config user.email "your.email@example.com"

# 기본 브랜치를 main으로 설정
git branch -M main

# .gitignore 파일 생성 확인
if [ ! -f .gitignore ]; then
  echo "⚠️  .gitignore 파일이 없습니다!"
  exit 1
fi

# 첫 커밋 (develop 브랜치는 이후 생성)
echo "📝 파일 스테이징 중..."
git add .

echo "💾 첫 커밋 생성 중..."
git commit -m "chore: initial project setup

- React + TypeScript + Vite 프로젝트 구조
- ESLint, Prettier 설정
- Vitest, Playwright 테스트 환경
- Todo 앱 구현 및 테스트
- CI/CD를 위한 기본 스크립트 추가"

echo "✅ 첫 커밋 완료!"

# develop 브랜치 생성
echo "🌿 develop 브랜치 생성 중..."
git checkout -b develop

echo ""
echo "=========================================="
echo "✅ Git 레포지토리 설정 완료!"
echo "=========================================="
echo ""
echo "📌 다음 단계:"
echo "1. GitLab에 새 프로젝트 생성"
echo "2. 원격 저장소 추가:"
echo "   git remote add origin <YOUR_GITLAB_REPO_URL>"
echo ""
echo "3. main 브랜치 푸시:"
echo "   git checkout main"
echo "   git push -u origin main"
echo ""
echo "4. develop 브랜치 푸시:"
echo "   git checkout develop"
echo "   git push -u origin develop"
echo ""
echo "5. GitLab에서 develop을 기본 브랜치로 설정 (Settings > Repository > Default Branch)"
echo ""