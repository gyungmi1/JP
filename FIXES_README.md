# 조앤박 블루베리 - GitHub Pages 이미지 경로 수정

## 수정 내용
- React/TSX에서 `/assets/...` 절대 경로를 `import.meta.env.BASE_URL` 기반 경로로 변경했습니다.
- CSS 배경 이미지도 Vite 기본 경로를 이용하도록 런타임 CSS 변수로 변경했습니다.
- GitHub Pages 프로젝트 주소 `/JP/`에 맞춘 favicon 경로(`/JP/favicon.png`)를 유지했습니다.
- 이전 빌드 결과물 `dist/`는 제거했습니다. GitHub Actions가 수정된 소스 코드로 새 `dist/`를 생성합니다.

## 적용 방법
1. 압축을 푼 프로젝트 파일로 기존 GitHub 저장소 파일을 교체합니다.
2. VS Code 터미널에서 `npm ci` 실행
3. `npm run build` 실행하여 빌드 확인
4. `git add .`
5. `git commit -m "Fix GitHub Pages image asset paths"`
6. `git push origin main`

GitHub Actions가 성공한 뒤 `https://gyungmi1.github.io/JP/`에서 Ctrl+Shift+R로 강력 새로고침하세요.


## 추가 수정: PNG/JPG 이미지가 배포에서 누락되는 문제
- `.gitattributes`에서 PNG/JPG가 Git LFS 대상으로 지정되어 있습니다.
- GitHub Actions의 `actions/checkout`은 기본적으로 LFS 파일을 자동 다운로드하지 않으므로 PNG가 LFS 포인터 상태로 빌드될 수 있습니다.
- `.github/workflows/deploy.yml`의 Checkout 단계에 `lfs: true`를 추가했습니다.
- GitHub 저장소에 이미지의 LFS 객체가 정상 업로드되어 있다는 전제에서, 다음 배포부터 실제 이미지 파일을 내려받아 `dist`에 포함합니다.

## 추가 수정: 서브페이지 새로고침 시 404 오류 해결
- React Router가 `BrowserRouter`를 사용하고 있어, 서브페이지 주소를 직접 새로고침하면 GitHub Pages가 해당 경로의 실제 파일을 찾다가 404를 반환할 수 있습니다.
- `scripts/create-pages-fallback.mjs`를 추가했습니다.
- `npm run build` 실행 후 생성된 `dist/index.html`을 `dist/404.html`로 자동 복사합니다.
- GitHub Pages는 존재하지 않는 경로에 대해 `404.html`을 제공하므로, React 앱이 다시 실행되어 `/JP/cart`, `/JP/story` 등 등록된 서브페이지 경로를 React Router가 처리할 수 있습니다.
- `.github/workflows/deploy.yml`은 기존처럼 `npm run build`를 실행하므로 별도 Actions 변경 없이 적용됩니다.

### 재배포 방법
1. 이 압축파일을 풀고 프로젝트 파일 전체를 기존 GitHub 저장소에 덮어씁니다.
2. `git add .` → `git commit -m "Fix GitHub Pages subpage refresh 404"` → `git push origin main`
3. GitHub 저장소의 **Actions** 탭에서 `Deploy to GitHub Pages` 작업이 초록색 체크로 완료되는지 확인합니다.
4. 배포 후 서브페이지에서 `Ctrl + Shift + R`로 강력 새로고침합니다.

참고: 등록된 React Router 경로만 정상 표시됩니다. 프로젝트에 정의되지 않은 주소는 별도의 404 화면을 표시하도록 추가 구현해야 합니다.


## GitHub Actions 배포 아티팩트 오류 수정
- 업로드 단계의 아티팩트 이름을 `github-pages`로 명시했습니다.
- 배포 전에 `dist/index.html` 및 `dist/404.html` 생성 여부를 검사하도록 추가했습니다.
- 파일이 없으면 배포 단계까지 진행하지 않고 원인을 분명하게 표시합니다.
- `actions/deploy-pages@v4`가 찾는 아티팩트 이름과 업로드 이름을 일치시켰습니다.
