# 페르페르 스튜디오

agent.md의 구조를 학습하며 내게 필요한 에이전트를 디자인할 수 있는 플랫폼

> **agent.md**는 AI에게 주는 설명서입니다. AI가 누구인지, 어떻게 말할지, 무엇을 하고 하지 말지를 적습니다.

- **차별점:** 긴 agent.md를 5칸(역할·말투·할 일·규칙·금지)으로 나눠 보여 주고, 캐릭터가 자기 말투로 칸마다 설명합니다. 내 호칭을 고르거나 글을 직접 고치면, 바꾼 그대로 복사됩니다.
- **기획 배경:** 남들은 잘 쓰는데 내 AI는 기대만큼 일을 못 할 때가 있습니다. 그 이유가 agent.md에 있다는 것과 고치는 법을 쉽게 알려 주고 싶었습니다.

**배포주소:** https://character-market-frontend.vercel.app

**메인화면**

![메인 화면](./docs/images/APP_MAIN_FIRST.png)

| 목록 | 상세 |
| --- | --- |
| ![목록 화면](./docs/images/APP_LIST_FIRST.png) | ![상세 화면](./docs/images/APP_DETAIL_FIRST.png) |

## 본인이 프로젝트에서 맡은일

- **박태희:** 기획과 총괄, 캐릭터 7명의 agent.md, 상세 화면(말풍선, 호칭 카드, 연필, 주사위, 한/영 전환), 문서, 발표 자료
- **한석규:** 개발 환경, 페이지 연결(라우팅), 상세 화면 첫 버전, 코드 정리(리팩터링), Vercel 배포
- **유휘경:** 메인 페이지, Header, Footer, TOP 버튼, 컴포넌트 구성, 색과 공통 스타일
- **김현근:** 캐릭터 카드 컴포넌트(메인과 목록에서 함께 사용), 목록 페이지, 캐릭터 데이터

## 주요기능

### 메인 `/`

위에서부터 아래 순서로 보입니다. 헤더 메뉴를 누르면 그 구역으로 내려갑니다.

1. **슬라이드 3장:** agent.md를 바꾸기 전과 뒤, 사이트 소개, 달라진 두 줄
2. **추천 캐릭터:** 7명 중 3명을 랜덤으로 보여 줌
3. **세 단계:** 고르기 → 읽기 → 복사해서 붙여넣기
4. **대답 비교:** 같은 질문에 기본 AI와 캐릭터가 어떻게 다르게 답하는지 보여 주는 예시
5. **agent.md 5칸:** 칸마다 무슨 뜻인지, 빼먹으면 어떻게 되는지
6. **자주 묻는 질문**
7. **마지막 안내:** 캐릭터 7명과 목록으로 가는 버튼

### 목록 `/items`

- 캐릭터 카드 7개를 보여 주고, 누르면 상세로 갑니다.
- 마지막 `내 페르 만들기` 카드는 준비 중(Coming Soon)이라 눌러도 이동하지 않습니다.

### 상세 `/items/:id`

- **칸별로 읽기:** 5칸과 예시가 파일 하나로 이어집니다. 위쪽 탭을 누르거나 스크롤하면 지금 읽는 칸이 표시됩니다.
- **말풍선 설명:** 캐릭터가 지금 칸을 자기 말투로 설명합니다. 화살표를 누르면 다음 칸으로 넘어갑니다.
- **내 호칭:** 카드 4개 중에 고르거나 10글자까지 직접 적습니다. 말풍선과 agent.md에 바로 들어갑니다.
- **연필:** 칸마다 글을 직접 고칩니다. `원래대로`를 누르면 그 칸만 처음 글로 돌아갑니다.
- **주사위:** 역할 칸은 이름을, 말투 칸은 성격과 말투를 랜덤으로 바꿉니다.
- **한/영 전환:** agent.md를 한국어나 영어로 보고 복사합니다.
- **복사하기:** agent.md 앞에 AI에게 하는 부탁 문장이 함께 복사됩니다. AI 채팅창에 붙여넣기만 하면 됩니다. 복사가 막힌 브라우저에서는 직접 복사하는 창이 열립니다.
- **없는 캐릭터 안내:** `/items/999`처럼 없는 번호로 들어오면 안내 문구와 목록으로 가는 링크를 보여 줍니다.

## 기술스택

| 기술 | 쓰는 이유 |
| --- | --- |
| React 19 | 헤더, 푸터, 카드처럼 되풀이되는 화면을 컴포넌트로 나눔 |
| React Router 7 | 페이지마다 주소를 나눠, 상세 화면을 주소로 바로 열기 |
| Vite 8 | 개발 서버 실행과 빌드 |
| CSS | 공통 색과 스타일은 `src/index.css`, 화면별 스타일은 `src/styles/`에서 관리 |
| ESLint | 코드에서 실수할 만한 곳을 미리 찾기 |
| Vercel | 만든 사이트를 인터넷에 배포 |

## 팀원

팀 이름: (최) 불4조 (강)

| 이름 | 역할 | 맡은 부분 |
| --- | --- | --- |
| 박태희 | 기획 · 총괄 · 상세 화면 | 기획 문서, agent.md 7개, `Item-detail.jsx`와 상세 컴포넌트, `hooks/`, README, 발표 자료 |
| 한석규 | 개발 환경 · 라우팅 · 배포 | `App.jsx`, `Item.jsx`, `utils/item.js`, 코드 리팩터링, Vercel 배포 |
| 유휘경 | 메인 화면 · 컴포넌트 · 스타일 | `Home-page.jsx`, `Hero-slider.jsx`, `Faq-item.jsx`, `Header.jsx`, `Footer.jsx`, `Top-button.jsx`, `index.css` |
| 김현근 | 카드 컴포넌트 · 데이터 · 목록 화면 | `Character-card.jsx`, `List.jsx`, `items.js` |

QA와 발표는 모두 함께 합니다.

## 컴포넌트 구조

```text
App                              주소와 페이지 연결
├── ScrollManager                페이지를 옮기면 맨 위로, 메뉴를 누르면 그 구역으로 이동
├── Header
├── HomePage                     /
│   ├── HeroSlider               슬라이드
│   │   ├── HeroSlideAgents
│   │   ├── HeroSlideIntro
│   │   └── HeroSlideDiff
│   ├── CharacterCard × 3        추천 캐릭터
│   ├── FaqItem × 4              자주 묻는 질문
│   ├── Landscape                풀밭 그림
│   └── TopButton
├── List                         /items
│   ├── CharacterCard × 7
│   └── Landscape
├── Item                         /items/:id (없는 번호면 안내 문구)
│   ├── ItemDetail               상세 화면의 상태를 모아 관리
│   │   ├── ItemPath             현재 위치와 뒤로 가기
│   │   ├── ItemCard             캐릭터 카드
│   │   │   ├── SpeechBubble     말풍선
│   │   │   └── NicknamePicker   호칭 입력과 호칭 카드
│   │   ├── AgentFile            agent.md 파일 (탭, 한/영)
│   │   │   └── AgentSection × 6 5칸과 예시
│   │   │       ├── SectionTools   연필, 주사위, 원래대로
│   │   │       └── SectionEditor  직접 고치는 칸
│   │   └── CopyDialog           복사가 막혔을 때 여는 창
│   └── Landscape
└── Footer
```

## 📁 폴더 구조

```text
perper-studio-frontend/
├── docs/                        기획부터 설계까지의 문서
├── src/
│   ├── assets/images/           캐릭터, 배경, 말풍선 그림
│   ├── components/
│   │   ├── Header.jsx           전체 화면
│   │   ├── Footer.jsx
│   │   ├── Scroll-manager.jsx
│   │   ├── Landscape.jsx
│   │   ├── Top-button.jsx
│   │   ├── Character-card.jsx   메인과 목록
│   │   ├── Hero-slider.jsx      메인
│   │   ├── Hero-slide-agents.jsx
│   │   ├── Hero-slide-intro.jsx
│   │   ├── Hero-slide-diff.jsx
│   │   ├── Faq-item.jsx
│   │   ├── Item-detail.jsx      상세
│   │   ├── Item-path.jsx
│   │   ├── Item-card.jsx
│   │   ├── Speech-bubble.jsx
│   │   ├── Nickname-picker.jsx
│   │   ├── Agent-file.jsx
│   │   ├── Agent-section.jsx
│   │   ├── Section-tools.jsx
│   │   ├── Section-editor.jsx
│   │   └── Copy-dialog.jsx
│   ├── data/
│   │   ├── items.js             캐릭터 7명 데이터
│   │   ├── detail.js            상세 화면의 버튼과 안내 글
│   │   ├── voices.js            캐릭터별 말풍선 글
│   │   └── per-words.js         주사위 낱말 (성, 이름, 성격, 말투)
│   ├── hooks/                   상세 화면의 상태를 다루는 함수
│   │   ├── use-agent-edit.js    연필과 주사위로 바꾼 내용
│   │   ├── use-copy.js          복사 성공과 실패
│   │   └── use-file-scroll.js   지금 읽는 칸과 스크롤
│   ├── pages/
│   │   ├── Home-page.jsx        메인
│   │   ├── List.jsx             목록
│   │   └── Item.jsx             상세
│   ├── styles/                  컴포넌트와 화면별 CSS
│   ├── utils/                   상세 화면에서 쓰는 계산 함수
│   │   ├── item.js              캐릭터 찾기, 호칭 넣기
│   │   ├── agent-edit.js        고친 글과 주사위 결과 만들기
│   │   ├── agent-file.js        화면과 복사에 쓸 agent.md 만들기
│   │   ├── copy-text.js         글 복사
│   │   └── detail-scroll.js     칸 위치 계산
│   ├── App.jsx                  주소와 페이지 연결
│   ├── App.css
│   ├── index.css                색과 공통 스타일
│   └── main.jsx                 시작 파일
├── index.html
├── package.json
└── vercel.json                  새로고침 404를 막는 배포 설정
```

캐릭터 7명의 내용은 `src/data/items.js` 한 곳에 적고, 여러 화면이 함께 씁니다.

## 실행방법

Node.js 20.19 이상이 필요합니다. (21 버전은 제외, 22 버전은 22.13 이상, 23 버전은 제외)

```bash
git clone https://github.com/lazrena/perper-studio-frontend.git
cd perper-studio-frontend
npm install
npm run dev
```

터미널에 나온 주소(보통 `http://localhost:5173`)를 브라우저에서 엽니다.

| 명령어 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 파일 만들기 (`dist/`) |
| `npm run preview` | 빌드한 결과를 내 컴퓨터에서 확인 |
| `npm run lint` | 코드 검사 |

## 산출물

| 산출물 | 내용 |
| --- | --- |
| [기획 확정본](<./docs/불4조 기획 확정본.md>) | 12/22에 확정한 기획 |
| [산출물 목차](./docs/README.md) | 문서 목록과 작성 규칙 |
| [PRD](./docs/01-prd.md) | 무엇을, 왜, 어디까지 만드는지 |
| [정보구조도](./docs/02-information-architecture.md) | 페이지 구조와 이동 흐름 |
| [요구사항 정의서](./docs/03-requirements.md) | 필수 기능과 완료 기준 |
| 화면설계서 | [메인](./docs/screens/SCR_MAIN.md) · [목록](./docs/screens/SCR_LIST.md) · [상세](./docs/screens/SCR_DETAIL.md) |
| [데이터 정의서](./docs/04-data-spec.md) | 화면에 넣을 내용과 데이터 모양 |
| [디자인 시스템](./docs/05-design-system.md) | 색, 글자, 간격, 컴포넌트 |
| [캐릭터 agent.md](./docs/md/README.md) | 캐릭터 7명의 agent.md와 [화면에 넣을 글](./docs/md/site-content.md) |
| [코드 약속](./docs/code-convention.md) | 이름 짓기와 코드 작성 규칙 |
| [회의록](./docs/회의록) · [회의안건](./docs/회의안건) | 팀 회의 기록 |

## 트러블슈팅

### 1. 내 컴퓨터에서는 되는데 Vercel 배포만 실패

- **증상:** 리팩터링을 합친 뒤 Vercel 배포가 실패했습니다. 윈도우에서는 빌드가 잘 됐습니다.
- **원인:** 코드는 `./components/Footer.jsx`를 부르는데 git에는 `footer.jsx`로 올라가 있었습니다. 윈도우는 파일 이름의 대소문자를 구분하지 않지만, Vercel(리눅스)은 구분합니다. 윈도우의 git은 대소문자만 바꾼 것을 알아채지 못해 그대로 지나갔습니다.
- **해결:** `git mv`로 임시 이름을 한 번 거쳐 파일 7개의 이름을 코드와 똑같이 맞췄습니다. ([PR #24](https://github.com/lazrena/perper-studio-frontend/pull/24))

### 2. 상세 화면에서 새로고침하면 404

- **증상:** 배포한 사이트의 `/items/5`에서 새로고침하면 404가 나왔습니다.
- **원인:** 우리 사이트는 HTML 파일이 하나뿐인 SPA(한 페이지 안에서 화면만 바꾸는 방식)입니다. 서버는 `/items/5`라는 파일을 찾다가 없어서 404를 보냈습니다.
- **해결:** 어떤 주소로 들어와도 첫 페이지를 열도록 `vercel.json`에 `rewrites` 설정을 넣었습니다. 그다음은 React Router가 주소에 맞는 화면을 보여 줍니다.

### 3. 복사해도 동작하지 않는 기능이 agent.md에 있음

- **증상:** `최 맥컬리스터`의 agent.md에는 다른 AI에 붙여넣으면 동작하지 않는 기능이 들어 있었습니다.
- **원인:** `items.js`에 넣은 글이 운동 기록 기능이 있는 앱 전용 원본이었습니다.
- **해결:** 채팅만으로 쓸 수 있게 5칸에 맞춰 다시 쓴 [웹용 글](./docs/md/mcallister-web-ko.md)로 바꿨습니다.

## 레퍼런스 출처

참고한 자료의 주소와 라이선스는 아래 문서에 있습니다.

| 문서 | 내용 |
| --- | --- |
| [레퍼런스 agent.md](./docs/07-agent-references.md) | 구조를 참고한 저장소와 고른 기준 (예전 캐릭터 기준) |
| [agent.md 번역 모음](./docs/data-draft/agents-ko/README.md) | 한국어로 옮겨 본 agent.md 7개의 원문 주소와 라이선스 |
| [3회차 회의록](./docs/회의록/20261216-회의록-3회차.md) | 화면 구조를 참고한 서비스 |

## 앞으로 할 일

아래 기능은 **아직 만들지 않았습니다.**

- [ ] 모바일 화면
- [ ] 내 페르 만들기 (나만의 캐릭터)
- [ ] 찜하기
- [ ] 스킬 골라 함께 복사하기
- [ ] 처음 온 사람을 위한 안내 팝업
