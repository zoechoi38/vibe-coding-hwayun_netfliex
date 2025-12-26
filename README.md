# Netflix-style Movie Website

TMDB API를 사용하여 현재 상영 중인 영화를 Netflix 스타일로 보여주는 웹사이트입니다.

## 파일 구성

- `index.html` - 메인 HTML 파일
- `style.css` - Netflix 스타일 CSS
- `script.js` - TMDB API 연동 JavaScript
- `.gitignore` - Git 제외 파일 목록

## GitHub에 업로드하기

프로젝트 디렉토리에서 다음 명령어를 실행하세요:

```powershell
# 1. Git 초기화
git init

# 2. 파일 추가
git add index.html style.css script.js .gitignore

# 3. 커밋
git commit -m "Initial commit: Netflix-style movie website with TMDB API"

# 4. 브랜치를 main으로 변경
git branch -M main

# 5. 원격 저장소 추가
git remote add origin https://github.com/zoechoi38/vibe-coding-hwayun_netfliex.git

# 6. 푸시
git push -u origin main
```

또는 `push_to_github.ps1` 스크립트를 실행하세요:

```powershell
.\push_to_github.ps1
```

## 사용 방법

브라우저에서 `index.html` 파일을 열면 됩니다. 

**참고**: CORS 제한 때문에 로컬 서버를 사용하는 것이 좋습니다:
- VS Code: Live Server 확장 사용
- Python: `python -m http.server 8000`
- Node.js: `npx serve`

