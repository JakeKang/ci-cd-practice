# GitLab 푸시 체크리스트

## 🚀 실행 순서

### 1. Git 초기화 및 첫 커밋

```bash
cd /home/claude/ci-cd-demo
bash scripts/init-git.sh
```

### 2. GitLab 프로젝트 생성

- [ ] 사내 GitLab에 로그인
- [ ] 새 프로젝트 생성 (ci-cd-demo)
- [ ] Git URL 복사

### 3. 원격 저장소 연결

```bash
# 실제 GitLab URL로 변경 필요
git remote add origin https://your-gitlab-server.com/your-username/ci-cd-demo.git
```

### 4. 브랜치 푸시

```bash
# main 브랜치 푸시
git checkout main
git push -u origin main

# develop 브랜치 푸시
git checkout develop
git push -u origin develop
```

### 5. GitLab 설정

- [ ] 기본 브랜치를 develop으로 변경
- [ ] GitLab Runner 활성화 확인
- [ ] 보호된 브랜치 설정 (main, develop)

### 6. 파이프라인 테스트

```bash
# 간단한 변경사항으로 테스트
git checkout develop
echo "# CI/CD Test" >> README.md
git add README.md
git commit -m "test: CI/CD pipeline test"
git push origin develop
```

### 7. GitLab에서 확인

- [ ] CI/CD → Pipelines에서 실행 확인
- [ ] 모든 Job이 성공하는지 확인

---

## 📊 예상 파이프라인 실행 시간

- **install_dependencies**: ~30초
- **lint + type_check**: ~10초 (병렬)
- **unit_test**: ~5초
- **e2e_test**: ~30초
- **build**: ~15초

**총 예상 시간**: 약 1분 30초

---

## 🔍 문제 발생 시

### 파이프라인이 시작되지 않음

→ Runner 활성화 확인 (Settings → CI/CD → Runners)

### Job이 pending 상태

→ Runner가 동작 중인지 확인

### 테스트 실패

→ 로컬에서 먼저 테스트 실행

```bash
pnpm ci
```

---

## 📝 다음 단계 미리보기

Step 4, 5에서 진행할 내용:

1. Dockerfile 작성
2. Docker 이미지 빌드 자동화
3. 사내 서버 배포 스크립트
4. main 브랜치 배포 파이프라인
5. 헬스 체크 자동화
