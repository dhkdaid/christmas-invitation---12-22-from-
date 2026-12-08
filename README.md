# Christmas Invitation Website

## 파일
- `index.html`: 웹페이지 구조
- `style.css`: 빈티지 크리스마스 디자인과 애니메이션
- `script.js`: 이름 개인화, 봉투 열기, 스와이프, 종소리

## 내 초대장 내용 수정
`index.html`에서 다음 문구를 검색해 실제 파티 정보로 바꾸세요.
- `DECEMBER __, 2026`
- `__:__ PM`
- `TO BE ANNOUNCED`
- 초대 메시지

## 친구별 이름 넣기
배포한 주소 뒤에 `?to=`를 붙이고 이름을 입력하면 됩니다.
예:
`https://YOUR-USERNAME.github.io/christmas-invitation/?to=민지`

이름에 공백이나 한글이 있어도 주소창에 입력하면 브라우저가 처리합니다.
친구별 링크를 각각 복사해 보내면 됩니다.

## 무료 배포: GitHub Pages
1. GitHub 계정으로 로그인하거나 무료 가입합니다.
2. 새 repository를 만들고 이름을 `christmas-invitation`으로 지정합니다.
3. `index.html`, `style.css`, `script.js` 세 파일을 저장소 최상위에 업로드합니다.
4. 저장소의 **Settings → Pages**로 이동합니다.
5. **Build and deployment**에서 `Deploy from a branch`를 선택합니다.
6. Branch를 `main`, 폴더를 `/ (root)`로 선택하고 **Save**를 누릅니다.
7. 잠시 기다리면 `https://YOUR-USERNAME.github.io/christmas-invitation/` 주소가 만들어집니다.

## 참고
- 별도 서버나 데이터베이스 없이 작동합니다.
- 배경음은 외부 음원 대신 브라우저에서 생성하는 짧은 오리지널 종소리입니다. 브라우저 정책상 소리는 버튼을 누른 뒤 재생됩니다.
- Google Fonts를 불러오므로 폰트 적용에는 인터넷 연결이 필요합니다. 연결이 안 되어도 기본 글꼴로 표시됩니다.
