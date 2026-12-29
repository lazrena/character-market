# 페르페르 스튜디오

agent.md의 구조를 학습하며 내게 필요한 에이전트를 디자인할 수 있는 플랫폼

- **차별점:** 긴 agent.md를 5칸(역할·말투·할 일·규칙·금지)으로 나눠 보여 주고, 칸을 누르면 캐릭터가 말풍선으로 설명합니다. 내 호칭을 입력하면 agent.md에도 바로 들어갑니다.
- **기획 배경:** 남들은 잘 쓰는데 내 AI는 기대만큼 일을 못 할 때가 있습니다. 그 이유가 agent.md에 있다는 것과 고치는 법을 쉽게 알려 주고 싶었습니다.

**배포주소:** (23일 첫 배포 후)

**메인화면:** (화면을 만든 뒤 캡처 넣기)

> 2026-12-22 기준, 기획을 마치고 개발을 준비하는 단계입니다. 아래 기능과 구조는 만들 계획입니다.

## 본인이 프로젝트에서 맡은일

- **박태희:** 기획과 총괄. 기획 확정본, 요구사항, 화면설계서, 캐릭터 7명의 agent.md, 데이터 최종 확인, README
- **한석규:** 개발 환경, 페이지 연결(라우팅), 상세페이지(가이드 말풍선, 호칭 입력, 복사하기), Vercel 배포
- **유휘경:** 메인 페이지, Header, Footer, TOP 버튼, 컴포넌트 구성, 색과 공통 스타일
- **김현근:** 캐릭터 카드 컴포넌트(메인과 목록에서 함께 사용), 캐릭터 7명 데이터 파일(`items.js`), 목록 페이지(카드 7개와 준비 중 카드, 카드 배치와 마우스 효과), 빌드 확인

## 주요기능

- **메인:** 슬라이드 3장(저절로 넘어감), 추천 캐릭터 3명(랜덤), 세 단계 안내, 같은 질문 대답 비교, agent.md 5칸 안내, 자주 묻는 질문. 위쪽 메뉴를 누르면 그 구역으로 내려감
- **목록:** 캐릭터 카드 7개, 준비 중(Soon) 카드 1개
- **상세:** 캐릭터 소개와 복사 버튼, agent.md 칸 메뉴(전체 보기 + 5칸), 말풍선, 내 호칭 입력
- **없는 주소:** 안내 문구와 목록으로 가는 버튼

필수 기능이 끝나면 주사위로 이름·성격·호칭 뽑기와 카드 등급에 도전합니다.

## 기술스택

| 기술 | 쓰는 이유 |
| --- | --- |
| React | 같은 모양의 캐릭터 카드를 컴포넌트 하나로 재사용 |
| React Router (설치 예정) | 페이지마다 주소를 나눠, 상세페이지를 주소로 바로 열기 |
| Vite | 개발 서버 실행과 빌드 |
| CSS | 색과 간격을 `src/index.css` 한 곳에서 관리 |
| Vercel (배포 예정) | GitHub와 연결해 배포 |

## 팀원

팀 이름: (최) 불4조 (강)

| 이름 | 역할 | 맡은 부분 |
| --- | --- | --- |
| 박태희 | 기획 · 총괄 | 기획서, 요구사항, 화면설계서, agent.md, 데이터 최종 확인, README, 발표 자료 |
| 한석규 | 개발 환경 · 라우팅 · 기능 · 배포 | 라우트 연결, 상세페이지, GuideBubble, 호칭 입력, 복사하기, Vercel 배포 |
| 유휘경 | 컴포넌트 · 스타일링 | 메인 페이지, Header, Footer, TopButton, 색과 공통 스타일(`index.css`) |
| 김현근 | 카드 컴포넌트 · 데이터 · 목록 화면 | CharacterCard, `items.js`, 목록 페이지, 준비 중(Soon) 카드, 빌드 확인 |

QA와 발표는 모두 함께 합니다.

## 컴포넌트 구조

```text
App (라우트 설정)
├── Header
├── HomePage          /
│   ├── CharacterCard × 3
│   └── TopButton
├── ListPage          /items
│   └── CharacterCard × 7
├── DetailPage        /items/:id
│   ├── GuideBubble
│   └── TopButton
└── Footer
```

## 📁 폴더 구조

```text
src/
├── components/   공통 컴포넌트 (Header, Footer, CharacterCard, GuideBubble, TopButton)
├── pages/        페이지 (HomePage, ListPage, DetailPage)
├── data/         캐릭터 7명 데이터 (items.js), 주사위 데이터 (도전)
├── App.jsx       라우트 설정
└── index.css     공통 스타일
docs/             산출물
```

캐릭터 7명의 내용은 `src/data/items.js` 한 곳에 적고, 목록과 상세가 함께 씁니다.

## 실행방법

Node.js 20.19 이상이 필요합니다. (21 버전은 제외, 22 버전은 22.12 이상)

```bash
git clone https://github.com/lazrena/character-market.git
cd character-market
npm install
npm run dev
```

터미널에 나온 주소(보통 `http://localhost:5173`)를 브라우저에서 엽니다.

## 산출물

기획부터 설계까지의 문서를 이 저장소의 `docs/` 폴더에 함께 제출합니다.

| 산출물 | 내용 |
| --- | --- |
| [기획 확정본](<./docs/불4조 기획 확정본.md>) | 12/22에 확정한 기획 |
| [산출물 목차](./docs/README.md) | 문서 목록과 작성 규칙 |
| [PRD](./docs/01-prd.md) | 무엇을, 왜, 어디까지 만드는지 |
| [정보구조도](./docs/02-information-architecture.md) | 페이지 구조와 이동 흐름 |
| [요구사항 정의서](./docs/03-requirements.md) | 필수 기능과 완료 기준 |
| 화면설계서 | [메인](./docs/screens/SCR_MAIN.md) · [목록](./docs/screens/SCR_LIST.md) · [상세](./docs/screens/SCR_DETAIL.md) |
| [데이터 정의서](./docs/04-data-spec.md) | 화면에 넣을 내용과 주사위 데이터 |
| [디자인 시스템](./docs/05-design-system.md) | 색, 글자, 간격, 컴포넌트 |
| [캐릭터 agent.md](./docs/md/README.md) | 캐릭터 7명의 agent.md와 [화면에 넣을 글](./docs/md/site-content.md) |
| [코드 약속](./docs/code-convention.md) | 이름 짓기와 코드 작성 규칙 |
| [회의록](./docs/회의록) · [회의안건](./docs/회의안건) | 팀 회의 기록 |

## 트러블슈팅

개발하면서 실제로 겪은 문제를 아래 형식으로 적습니다.

### 1. (문제 이름)

- **증상:**
- **원인:**
- **해결:**
