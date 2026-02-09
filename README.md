# 스넬의 법칙 시각화 (Snell's Law Visualizer)

두 매질의 굴절률을 입력하면 굴절각과 전반사각을 계산하고, 굴절 패선을 시각적으로 보여주는 웹 애플리케이션입니다.

## 기능

- 두 매질의 굴절률 값 입력
- **입사각 입력 시 굴절각 즉시 표시** (입사각 → 굴절각 창)
- 입사각에 따른 굴절각 그래프 시각화
- 전반사각 계산 및 전반사가 일어나는 입사각 표시
- 전반사 발생 시 "전반사 발생" 안내

## 기술 스택

- React 18
- Vite
- HTML5 Canvas

## 설치 및 실행

### 사전 요구사항

- Node.js 16 이상
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

### 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 스넬의 법칙

스넬의 법칙은 다음과 같이 표현됩니다:

```
n₁ × sin(θ₁) = n₂ × sin(θ₂)
```

여기서:
- n₁: 첫 번째 매질의 굴절률
- n₂: 두 번째 매질의 굴절률
- θ₁: 입사각
- θ₂: 굴절각

### 전반사각

n₁ > n₂일 때, 전반사각은 다음과 같이 계산됩니다:

```
θc = arcsin(n₂/n₁)
```

입사각이 전반사각보다 크면 전반사가 발생합니다.

---

## Git 등록 및 Vercel 배포 단계

수정된 프로그램을 **Git(GitHub)에 등록**한 뒤 **Vercel로 배포**하는 순서입니다.

### 1단계: Git 설치 확인

- [Git 다운로드](https://git-scm.com/downloads) 후 설치되어 있는지 확인합니다.
- 터미널에서 `git --version` 입력 시 버전이 나오면 됩니다.

### 2단계: GitHub 저장소 만들기

1. [GitHub](https://github.com)에 로그인합니다.
2. 오른쪽 상단 **+** → **New repository**를 클릭합니다.
3. **Repository name**에 원하는 이름 입력 (예: `snells-law-visualizer`).
4. **Public** 선택 후 **Create repository**를 클릭합니다.
5. 생성된 저장소 페이지의 URL을 복사해 둡니다.  
   예: `https://github.com/사용자명/snells-law-visualizer`

### 3단계: 로컬에서 Git 저장소 초기화 및 커밋

프로젝트 폴더(예: `snells law`)에서 터미널을 열고 아래를 순서대로 실행합니다.

```bash
git init
git add .
git status
```

- `git status`로 커밋될 파일 목록을 확인한 뒤, 문제 없으면:

```bash
git commit -m "스넬의 법칙 시각화 - 입사각에 따른 굴절각 그래프 및 전반사각 표시"
```

### 4단계: GitHub에 푸시

아래에서 `사용자명`과 `저장소명`을 본인 GitHub 사용자명과 2단계에서 만든 저장소 이름으로 바꿉니다.

```bash
git remote add origin https://github.com/사용자명/저장소명.git
git branch -M main
git push -u origin main
```

- GitHub 로그인 창이 뜨면 로그인하거나, Personal Access Token을 사용합니다.
- 푸시가 끝나면 GitHub 저장소에 코드가 올라가 있습니다.

### 5단계: Vercel 배포

**방법 A – Vercel 웹사이트 (권장)**

1. [Vercel](https://vercel.com)에 접속해 **GitHub 계정으로 로그인**합니다.
2. **Add New…** → **Project**를 클릭합니다.
3. **Import Git Repository**에서 방금 푸시한 **저장소를 선택**하고 **Import**를 클릭합니다.
4. **Configure Project** 화면에서:
   - **Framework Preset**: Vite (자동 감지될 수 있음)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Deploy**를 클릭합니다.
6. 빌드가 끝나면 **Visit** 버튼으로 배포된 사이트 주소(예: `https://snells-law-visualizer.vercel.app`)를 열 수 있습니다.

**방법 B – Vercel CLI**

1. 터미널에서 설치 및 로그인:

```bash
npm install -g vercel
vercel login
```

2. 프로젝트 폴더에서 배포:

```bash
vercel
```

3. 질문에 따라 진행 (프로젝트 이름, 설정 등).  
   끝나면 터미널에 배포 URL이 출력됩니다.

### 6단계: 이후 수정 시 (재배포)

코드를 수정한 뒤 다시 GitHub에 올리면, **Vercel에 연결해 두었다면 자동으로 재배포**됩니다.

```bash
git add .
git commit -m "수정 내용 요약"
git push
```

- Vercel 대시보드에서 배포 상태와 URL을 확인할 수 있습니다.

---

## 수정된 프로그램을 다시 GitHub에 올리고 Vercel로 배포하기

이미 한 번 GitHub에 올리고 Vercel로 배포한 상태에서, **코드를 수정한 뒤 다시 올리고 배포**하는 과정입니다.

### 1단계: 수정 사항 저장 (커밋)

프로젝트 폴더에서 터미널을 열고, 수정·추가한 파일을 스테이징하고 커밋합니다.

```bash
git add .
git status
```

- `git status`로 변경된 파일 목록을 확인한 뒤:

```bash
git commit -m "입사각 입력 시 굴절각 표시 창 추가"
```

- 커밋 메시지는 실제 수정 내용에 맞게 바꿔도 됩니다 (예: `"전반사각 표시 개선"`).

### 2단계: GitHub에 푸시

원격 저장소가 이미 연결되어 있다면 아래만 실행하면 됩니다.

```bash
git push
```

- 처음에 `git remote add origin ...`을 한 적이 없다면, 먼저 [4단계: GitHub에 푸시](#4단계-github에-푸시)처럼 `remote`를 추가한 뒤 `git push -u origin main`을 실행합니다.
- 푸시가 완료되면 GitHub 저장소에 최신 코드가 반영됩니다.

### 3단계: Vercel 자동 재배포 확인

- Vercel 프로젝트를 **GitHub 저장소와 연결**해 두었다면, `git push`만 하면 **자동으로 새 배포**가 시작됩니다.
- [Vercel 대시보드](https://vercel.com/dashboard) → 해당 프로젝트 → **Deployments**에서 진행 상황을 확인할 수 있습니다.
- 배포가 끝나면 같은 URL(예: `https://snells-law.vercel.app`)에서 수정된 내용을 볼 수 있습니다.

### 정리

| 단계 | 할 일 |
|------|--------|
| 1 | `git add .` → `git commit -m "메시지"` |
| 2 | `git push` |
| 3 | Vercel 대시보드에서 배포 완료 확인 |

수정할 때마다 **1단계 → 2단계**만 반복하면 되고, Vercel은 푸시할 때마다 자동으로 다시 배포합니다.

## 라이선스

MIT

