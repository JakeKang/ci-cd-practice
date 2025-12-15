# GitLab 프로젝트 설정 가이드

이 문서는 사내망 GitLab에 프로젝트를 생성하고 CI/CD를 설정하는 단계별 가이드입니다.

## 📋 목차

1. [GitLab 프로젝트 생성](#1-gitlab-프로젝트-생성)
2. [로컬 저장소 연결](#2-로컬-저장소-연결)
3. [브랜치 전략 설정](#3-브랜치-전략-설정)
4. [GitLab Runner 설정](#4-gitlab-runner-설정)
5. [Merge Request 설정](#5-merge-request-설정)
6. [보호된 브랜치 설정](#6-보호된-브랜치-설정)

---

## 1. GitLab 프로젝트 생성

### 1-1. 새 프로젝트 생성

1. 사내 GitLab에 로그인 (`https://your-gitlab-server.com`)
2. 오른쪽 상단 **"+"** 버튼 클릭 → **"New project"** 선택
3. **"Create blank project"** 선택

### 1-2. 프로젝트 정보 입력

- **Project name**: `ci-cd-demo`
- **Project slug**: `ci-cd-demo` (자동 생성됨)
- **Visibility Level**:
  - Private: 팀 내부용
  - Internal: 사내 모든 사람이 볼 수 있음
- **Initialize repository with a README**: ❌ 체크 해제 (이미 로컬에 README 있음)
- **Create project** 클릭

### 1-3. 프로젝트 URL 복사

생성 후 표시되는 Git URL을 복사합니다:

```
https://your-gitlab-server.com/your-username/ci-cd-demo.git
```

---

## 2. 로컬 저장소 연결

### 2-1. Git 초기화 (이미 완료된 경우 생략)

```bash
cd ci-cd-demo
bash scripts/init-git.sh
```

### 2-2. 원격 저장소 추가

```bash
# GitLab URL을 실제 URL로 변경
git remote add origin https://your-gitlab-server.com/your-username/ci-cd-demo.git

# 원격 저장소 확인
git remote -v
```

### 2-3. 브랜치 푸시

#### main 브랜치 푸시

```bash
git checkout main
git push -u origin main
```

#### develop 브랜치 푸시

```bash
git checkout develop
git push -u origin develop
```

### 2-4. GitLab에서 확인

브라우저에서 GitLab 프로젝트 페이지를 새로고침하여 코드가 업로드되었는지 확인합니다.

---

## 3. 브랜치 전략 설정

### 3-1. 기본 브랜치 설정

1. GitLab 프로젝트 → **Settings** → **Repository**
2. **Default branch** 섹션에서 `develop`으로 변경
3. **Save changes**

**왜 develop을 기본 브랜치로?**

- 새로운 기능 개발은 모두 develop에서 분기
- main은 프로덕션 배포용으로만 사용
- develop에서 충분히 테스트 후 main으로 병합

### 3-2. 브랜치 전략 요약

```
main (프로덕션)
  ↑
  MR (배포 시)
  ↑
develop (개발 통합)
  ↑
  MR (기능 완료 시)
  ↑
feature/* (기능 개발)
```

---

## 4. GitLab Runner 설정

### 4-1. Runner란?

- CI/CD 파이프라인을 실행하는 서버/프로세스
- GitLab Server와는 별도로 동작
- 사내망의 경우 일반적으로 사내 서버에 설치

### 4-2. Runner 확인

1. GitLab 프로젝트 → **Settings** → **CI/CD**
2. **Runners** 섹션 확인

**두 가지 Runner 타입:**

- **Shared Runners**: GitLab 관리자가 설정한 공용 Runner
- **Specific Runners**: 프로젝트 전용 Runner

### 4-3. Shared Runner 사용 (권장)

사내 GitLab에 이미 설정된 Shared Runner가 있다면:

1. **Runners** 섹션에서 **"Enable shared runners for this project"** 활성화
2. 별도 설정 없이 바로 사용 가능

### 4-4. Specific Runner 설정 (필요시)

사내 서버에 Runner를 직접 설치하는 경우:

```bash
# GitLab Runner 설치 (Ubuntu/Debian 기준)
curl -L "https://packages.gitlab.com/install/repositories/runner/gitlab-runner/script.deb.sh" | sudo bash
sudo apt-get install gitlab-runner

# Runner 등록
sudo gitlab-runner register
```

등록 시 필요한 정보:

- **GitLab instance URL**: `https://your-gitlab-server.com`
- **Registration token**: GitLab 프로젝트 → Settings → CI/CD → Runners에서 확인
- **Description**: `my-runner`
- **Tags**: `docker, linux`
- **Executor**: `docker`
- **Default Docker image**: `node:20-alpine`

### 4-5. Runner 동작 확인

```bash
# Runner 상태 확인
sudo gitlab-runner status

# Runner 로그 확인
sudo gitlab-runner --debug run
```

---

## 5. Merge Request 설정

### 5-1. MR 기본 설정

1. GitLab 프로젝트 → **Settings** → **Merge requests**
2. 다음 옵션 활성화:
   - ✅ **Pipelines must succeed**: CI가 통과해야 병합 가능
   - ✅ **All discussions must be resolved**: 모든 코멘트 해결 필수
   - ✅ **Delete source branch after merge**: 병합 후 자동 삭제

### 5-2. MR 템플릿 설정 (선택)

`.gitlab/merge_request_templates/default.md` 파일 생성:

```markdown
## 변경 사항

<!-- 이번 MR에서 변경된 내용을 간략히 설명 -->

## 테스트 방법

<!-- 변경 사항을 테스트하는 방법 -->

## 체크리스트

- [ ] 테스트 추가/수정
- [ ] 문서 업데이트
- [ ] Breaking changes 여부 확인

## 스크린샷 (해당 시)

<!-- UI 변경이 있다면 스크린샷 첨부 -->
```

---

## 6. 보호된 브랜치 설정

### 6-1. main 브랜치 보호

1. GitLab 프로젝트 → **Settings** → **Repository**
2. **Protected branches** 섹션
3. `main` 브랜치 설정:
   - **Allowed to merge**: Maintainers
   - **Allowed to push**: No one
   - **Allowed to force push**: ❌ 비활성화

**효과:**

- main에 직접 push 불가능 (MR을 통해서만 병합)
- 실수로 main을 망가뜨리는 것 방지

### 6-2. develop 브랜치 보호

1. `develop` 브랜치 설정:
   - **Allowed to merge**: Developers + Maintainers
   - **Allowed to push**: No one
   - **Allowed to force push**: ❌ 비활성화

---

## 7. 첫 파이프라인 실행

### 7-1. develop 브랜치에 변경사항 푸시

```bash
# 현재 develop 브랜치에 있는지 확인
git branch

# 간단한 변경 (README 수정)
echo "# Test CI/CD" >> README.md
git add README.md
git commit -m "test: CI/CD 파이프라인 테스트"
git push origin develop
```

### 7-2. 파이프라인 확인

1. GitLab 프로젝트 → **CI/CD** → **Pipelines**
2. 자동으로 생성된 파이프라인 확인
3. 각 Job 클릭하여 로그 확인

### 7-3. 파이프라인 단계

```
install_dependencies → 성공 ✅
    ↓
lint + type_check → 성공 ✅
    ↓
unit_test + e2e_test → 성공 ✅
    ↓
build → 성공 ✅
```

---

## 8. 일반적인 워크플로우

### 8-1. 새 기능 개발

```bash
# develop에서 최신 코드 받기
git checkout develop
git pull origin develop

# 새 기능 브랜치 생성
git checkout -b feature/add-priority

# 기능 개발...
# 커밋...

# 푸시
git push origin feature/add-priority
```

### 8-2. Merge Request 생성

1. GitLab에서 **"Create merge request"** 버튼 클릭
2. Source: `feature/add-priority`
3. Target: `develop`
4. 제목과 설명 작성
5. **Create merge request**

### 8-3. CI/CD 자동 실행

- MR 생성 시 자동으로 파이프라인 실행
- 모든 테스트 통과 확인
- 코드 리뷰 후 병합

### 8-4. develop → main 배포

```bash
# develop에서 main으로 MR 생성
# Target: main
# Source: develop
```

---

## 9. 트러블슈팅

### 9-1. Runner가 Job을 가져오지 못함

**증상**: 파이프라인이 "pending" 상태에서 멈춤

**해결:**

```bash
# Runner 재시작
sudo gitlab-runner restart

# Runner 로그 확인
sudo gitlab-runner --debug run
```

### 9-2. 캐시 문제

**증상**: 의존성 설치가 매번 느림

**해결:**

```bash
# 캐시 정리
sudo gitlab-runner clear-cache
```

### 9-3. 파이프라인 실패

**일반적인 원인:**

1. 린트 에러: 로컬에서 `pnpm lint` 실행
2. 테스트 실패: 로컬에서 `pnpm test` 실행
3. 타입 에러: 로컬에서 `pnpm type-check` 실행

**로컬에서 CI 전체 실행:**

```bash
pnpm ci
```

---

## 10. 다음 단계

✅ 현재까지 완료:

- GitLab 프로젝트 생성
- 브랜치 전략 설정
- 기본 CI/CD 파이프라인 구축

🎯 다음 단계 (Step 4, 5):

- Docker 이미지 빌드
- 사내 서버 자동 배포
- 배포 후 헬스 체크

---

## 📚 참고 자료

- [GitLab CI/CD 공식 문서](https://docs.gitlab.com/ee/ci/)
- [GitLab Runner 설치 가이드](https://docs.gitlab.com/runner/install/)
- [CI/CD 변수 설정](https://docs.gitlab.com/ee/ci/variables/)
