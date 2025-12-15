# CI/CD Demo - Todo App

React + TypeScript + Vite 기반의 간단한 Todo 애플리케이션으로 GitLab CI/CD 학습을 위한 데모 프로젝트입니다.

## 🚀 기술 스택

- **Framework**: React 18+
- **Language**: TypeScript 5+
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Testing**: Vitest + Playwright
- **Linting**: ESLint + Prettier
- **CI/CD**: GitLab CI/CD
- **Deployment**: Docker

## 📦 설치 및 실행

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev

# 빌드
pnpm build

# 빌드 결과물 미리보기
pnpm preview
```

## 🧪 테스트

```bash
# 단위/통합 테스트 실행
pnpm test

# 테스트 watch 모드
pnpm test:watch

# 커버리지 확인
pnpm test:coverage

# E2E 테스트 실행
pnpm test:e2e

# E2E 테스트 UI 모드
pnpm test:e2e:ui
```

## 🔍 코드 품질

```bash
# 린트 체크
pnpm lint

# 린트 자동 수정
pnpm lint:fix

# 포맷 체크
pnpm format:check

# 포맷 자동 수정
pnpm format

# 타입 체크
pnpm type-check

# 전체 CI 검증 (로컬에서 실행)
pnpm ci
```

## 🌿 브랜치 전략

- `main`: 프로덕션 배포 브랜치
- `develop`: 개발 통합 브랜치
- `feature/*`: 기능 개발 브랜치

## 🔄 CI/CD 파이프라인

### Develop 브랜치

1. 린팅 검사
2. 타입 체크
3. 단위/통합 테스트
4. E2E 테스트
5. 빌드 검증

### Main 브랜치

1. 빌드
2. Docker 이미지 생성
3. 사내 서버 배포
4. 헬스 체크

## 📁 프로젝트 구조

```
src/
├── types/           # TypeScript 타입 정의
├── hooks/           # 커스텀 훅
├── components/      # React 컴포넌트
├── App.tsx          # 메인 애플리케이션
└── test/            # 테스트 설정

e2e/                 # E2E 테스트
├── todo.spec.ts

tests/               # 추가 테스트
```

## 🐳 Docker 배포

```bash
# Docker 이미지 빌드
docker build -t ci-cd-demo:latest .

# 컨테이너 실행
docker run -p 80:80 ci-cd-demo:latest
```

## 📝 개발 가이드

### 새로운 기능 추가하기

1. `develop` 브랜치에서 새 브랜치 생성

   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/new-feature
   ```

2. 기능 개발 및 테스트 작성

3. 로컬에서 CI 검증

   ```bash
   pnpm ci
   ```

4. 커밋 및 푸시

   ```bash
   git add .
   git commit -m "feat: add new feature"
   git push origin feature/new-feature
   ```

5. GitLab에서 `develop`으로 Merge Request 생성

6. CI 파이프라인 통과 확인 후 병합

## 🤝 기여 가이드

1. 모든 코드는 TypeScript로 작성
2. 새로운 기능에는 테스트 필수
3. ESLint/Prettier 규칙 준수
4. 커밋 메시지는 Conventional Commits 형식 사용
   - `feat:` 새로운 기능
   - `fix:` 버그 수정
   - `docs:` 문서 변경
   - `style:` 코드 포맷팅
   - `refactor:` 리팩토링
   - `test:` 테스트 추가/수정
   - `chore:` 빌드/설정 변경

## 📄 라이선스

MIT License
