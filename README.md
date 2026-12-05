# 연말정산 도우미 앱

연말정산 공제 항목을 카드 형태로 확인할 수 있는 한 화면 웹 앱입니다.

## 구성

- `index.html` — 앱 화면 (HTML·CSS·JS 한 파일)
- `book.json` — 앱이 불러오는 데이터

## 실행

`index.html`이 같은 폴더의 `book.json`을 `fetch`로 불러오기 때문에, 파일을 더블클릭해서 열면 데이터가 로드되지 않을 수 있습니다. 로컬 서버로 여세요.

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

GitHub Pages로 배포하면 별도 서버 없이 바로 열 수 있습니다 (Settings → Pages → Branch: `main` / root).

> 이 앱의 내용은 참고용이며 세무 자문이 아닙니다.
