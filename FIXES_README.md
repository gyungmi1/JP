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
