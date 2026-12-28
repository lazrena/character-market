# Code Convention

> **한 줄 원칙**: 코드 모양은 도구가 맞추고, 이름과 구조는 사람이 지킵니다.

이 문서는 페르페르 스튜디오(불4조) 팀의 코드 작성 약속입니다.

> **우리 기술:** Vite + React(`.jsx`) + JavaScript(`.js`) + 일반 CSS. TypeScript, Tailwind, Next.js는 쓰지 않습니다.

실무 팀이 실제로 쓰는 방식을 기준으로 했고, 처음 협업하는 팀원도 지킬 수 있도록 꼭 필요한 것만 남겼습니다.

- 깃허브 브랜치·커밋·PR 규칙은 **Github Rules** 페이지에 따로 정리합니다.
- 규칙을 바꾸고 싶으면 회의에서 이야기하고 이 문서를 고칩니다.

---

## 목차

1. [자동 정리 도구](#1-자동-정리-도구)
2. [이름 짓기](#2-이름-짓기)
3. [파일과 폴더](#3-파일과-폴더)
4. [컴포넌트 작성](#4-컴포넌트-작성)
5. [함수 작성](#5-함수-작성)
6. [라우팅](#6-라우팅)
7. [스타일 (CSS)](#7-스타일-css)
8. [데이터 관리](#8-데이터-관리)
9. [주석](#9-주석)
10. [PR 올리기 전 체크리스트](#10-pr-올리기-전-체크리스트)

---

## 1. 자동 정리 도구

들여쓰기, 따옴표, 쉼표, 줄바꿈 같은 **코드 모양은 사람이 외우지 않습니다.** 도구가 저장할 때 자동으로 맞춥니다.

| 도구 | 하는 일 |
| --- | --- |
| **Prettier** | 저장할 때 코드 모양을 자동 정리합니다. |
| **ESLint** | 안 쓰는 변수, 실수하기 쉬운 코드를 빨간 줄로 알려 줍니다. |

### 왜 도구에 맡기나요?

- 사람마다 스타일이 다르면, 기능은 그대로인데 줄바꿈만 바뀐 변경이 PR에 섞여서 리뷰가 어려워집니다.
- "쉼표 뒤에 줄바꿈을 할까?" 같은 고민을 도구가 대신 해 줍니다. 팀원은 기능과 이름에만 집중하면 됩니다.

### 팀원이 할 일

1. VS Code 확장 프로그램 **Prettier - Code formatter**, **ESLint**를 설치합니다.
2. VS Code 설정에서 **Format On Save**를 켭니다.
3. 레포에 들어 있는 `.vscode/settings.json`이 있으면 그대로 씁니다.

```json
// .vscode/settings.json (예시)
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

> ESLint는 레포에 설치되어 있습니다. `npm run lint`로 한 번에 검사합니다. Prettier는 아직 없어서, 설치와 설정 파일은 한석규가 맡습니다. 라이브러리를 설치할 때는 `package.json` 담당인 한석규에게 먼저 말합니다.

### 규칙

- **빨간 줄(ESLint 오류)이 남아 있으면 PR을 올리지 않습니다.**
- Prettier 설정은 팀이 합의하기 전에 혼자 바꾸지 않습니다.

---

## 2. 이름 짓기

실무 코드 리뷰에서 가장 많이 받는 지적이 **이름**입니다. 이름만 잘 지어도 주석 없이 읽히는 코드가 됩니다.

### 공통 규칙

- 이름은 **영어**로 씁니다.
- **줄임말을 쓰지 않습니다.** `btn` → `button`, `idx` → `index`, `msg` → `message`
- 읽었을 때 **무엇인지, 무엇을 하는지** 알 수 있어야 합니다.

### 대상별 규칙

| 대상 | 규칙 | 좋은 예 | 나쁜 예 |
| --- | --- | --- | --- |
| 컴포넌트·화면 파일 | 첫 글자만 대문자 + 하이픈 | `Character-card.jsx` | `CharacterCard.jsx`, `card1.jsx` |
| 그 밖의 파일 (CSS, 데이터, 함수) | 소문자 + 하이픈(kebab-case) | `character-card.css`, `use-copy.js` | `useCopy.js` |
| 컴포넌트 | 대문자로 시작(PascalCase) | `CharacterCard` | `characterCard`, `Card1` |
| 변수 | 소문자로 시작(camelCase), 명사 | `characterList`, `nickname` | `data`, `arr`, `a`, `temp` |
| 함수 | 소문자로 시작, 동사로 시작 | `findItem`, `copyAgentMarkdown` | `item`, `copy1` |
| 이벤트 함수 | `handle` + 대상 + 동작 | `handleCopyClick` | `click`, `onClick2` |
| 참/거짓 값 | `is`, `has`, `can`으로 시작 | `isOpen`, `isCopied`, `hasError` | `loading`, `flag`, `check` |
| 상수 | 대문자 + 밑줄(UPPER_SNAKE_CASE) | `MAX_NICKNAME_LENGTH` | `max`, `maxLength1` |
| 배열 | 복수형 또는 `~List` | `items`, `faqList` | `item`, `faqArr` |
| CSS 클래스 | BEM (7장) | `character-card__title` | `title1`, `redBox` |

### 예시

```jsx
// ✕ 나쁜 예: 무엇인지 알 수 없습니다.
const d = getData();
const f = true;
function click() {}

// ○ 좋은 예: 이름만 읽어도 뜻이 보입니다.
const recommendedItems = pickRandomItems(items);
const isCopied = true;
function handleCopyClick() {}
```

### 이벤트 함수와 props 이름

- 컴포넌트 **안에서 만드는 함수**는 `handle~`로 씁니다.
- 부모에게서 **props로 받는 함수**는 `on~`으로 씁니다.

```jsx
// 부모
<CopyButton onCopy={handleCopyClick} />

// 자식
function CopyButton({ onCopy }) {
  return <button onClick={onCopy}>agent.md 복사하기</button>;
}
```

---

## 3. 파일과 폴더

```
src/
├─ components/    # 화면을 이루는 컴포넌트 (Header.jsx, Character-card.jsx, Item-detail.jsx 등)
├─ pages/         # 화면 (Home-page.jsx, List.jsx, Item.jsx)
├─ styles/        # 컴포넌트와 화면별 CSS (character-card.css 등)
├─ data/          # 데이터와 화면 글 (items.js, voices.js, detail.js, per-words.js)
├─ hooks/         # 상태를 다루는 함수 (use-copy.js 등)
├─ utils/         # 계산하는 함수 (agent-file.js 등)
├─ assets/
│  └─ images/     # 화면에 쓰는 이미지 (캐릭터, 메인 슬라이드)
├─ App.jsx        # 주소 연결표 (Routes)
├─ main.jsx       # 시작점 (BrowserRouter)
└─ index.css      # 공통 색, 글꼴, 간격
```

> `App.jsx`와 `main.jsx`는 Vite가 만든 이름을 그대로 씁니다.

### 규칙

- 화면에 쓰는 이미지는 모두 **`src/assets/images/`** 에 둡니다. 쓸 때는 파일 맨 위에서 `import`로 불러옵니다. `"/src/assets/..."`처럼 글자로 적으면 배포한 뒤에 이미지가 안 나옵니다.
- **컴포넌트 1개 = 파일 1개**입니다. 파일 이름과 컴포넌트 이름을 맞춥니다.
  - `Character-card.jsx` 안에는 `CharacterCard`가 있습니다.
- 컴포넌트의 CSS는 `src/styles/`에 같은 이름으로 둡니다. `Character-card.jsx`는 `character-card.css`
- 파일 이름의 대소문자는 `import`에 적은 것과 똑같아야 합니다. 다르면 윈도우에서는 되고 Vercel에서는 배포가 실패합니다.
- 아래 공통 파일은 담당자만 고칩니다. 바꿀 것이 있으면 담당자에게 말합니다.

| 파일 | 담당 |
| --- | --- |
| `App.jsx`, `package.json` | 한석규 |
| `index.css` | 유휘경 |
| `items.js` | 김현근 |

- 이미지 파일 이름도 소문자 + 하이픈으로 씁니다. `Cute Cat.PNG` → `cute-cat.png`

---

## 4. 컴포넌트 작성

### 규칙

- 컴포넌트는 **한 가지 역할**만 합니다. 200줄이 넘어가면 나눌 수 있는지 살펴봅니다.
- props는 함수 괄호 안에서 바로 꺼내 씁니다. `function CharacterCard({ name, imageUrl })`
- 반복해서 그리는 목록에는 `key`로 **고유한 id**를 씁니다. 배열 순서(index)는 쓰지 않습니다.

### 예시

```jsx
import { Link } from "react-router-dom";
import "../styles/character-card.css";

export default function CharacterCard({ id, name, imageUrl, description }) {
  return (
    <Link to={`/items/${id}`} className="character-card">
      <img className="character-card__image" src={imageUrl} alt={name} />
      <h3 className="character-card__title">{name}</h3>
      <p className="character-card__description">{description}</p>
    </Link>
  );
}
```

```jsx
// ✕ index를 key로 쓰면 순서가 바뀔 때 화면이 꼬일 수 있습니다.
items.map((item, index) => <CharacterCard key={index} {...item} />);

// ○ 고유한 id를 씁니다.
items.map((item) => <CharacterCard key={item.id} {...item} />);
```

---

## 5. 함수 작성

### 규칙

1. **함수 1개 = 한 가지 일**입니다. 이름에 "그리고(and)"가 들어가면 둘로 나눕니다.
2. **숫자를 그냥 쓰지 않습니다.** 의미 있는 이름의 상수로 만듭니다.
3. **조건이 안 맞으면 먼저 빠져나옵니다(early return).** if 안에 if가 겹겹이 쌓이지 않게 합니다.
4. **`console.log`는 확인이 끝나면 지우고 커밋합니다.**

### 예시: 숫자에 이름 붙이기

```js
// ✕ 10이 무슨 뜻인지 모릅니다.
if (nickname.length > 10) return;

// ○ 이름만 보고 뜻을 알 수 있습니다.
const MAX_NICKNAME_LENGTH = 10;
if (nickname.length > MAX_NICKNAME_LENGTH) return;
```

### 예시: 먼저 빠져나오기

```js
// ✕ 안쪽으로 계속 들어갑니다.
function copyAgentMarkdown(markdown) {
  if (markdown) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(markdown);
    }
  }
}

// ○ 안 되는 경우를 먼저 걸러 냅니다.
function copyAgentMarkdown(markdown) {
  if (!markdown) return;
  if (!navigator.clipboard) return;

  navigator.clipboard.writeText(markdown);
}
```

### 예시: 한 가지 일만 하기

```js
// ✕ 문서 만들기와 복사를 한 함수가 다 합니다.
function makeAndCopyMarkdown() { /* ... */ }

// ○ 나눠 두면 각각 확인하고 다시 쓰기 쉽습니다.
function createAgentMarkdown(item, nickname) { /* ... */ }
function copyAgentMarkdown(markdown) { /* ... */ }
```

---

## 6. 라우팅

### 규칙

- 주소는 3개만 씁니다. `/`, `/items`, `/items/:id`
- 사이트 안에서 이동할 때는 `<a>` 대신 **`<Link>`**를 씁니다. `<a>`는 화면이 깜빡이며 새로 열립니다.
- 주소의 `id`는 글자라서 **`Number(id)`로 바꿔** 비교합니다.
- 없는 `id`로 들어와도 화면이 멈추지 않게, 못 찾은 경우를 먼저 처리합니다.

### 예시

```jsx
import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";

export default function DetailPage() {
  const { id } = useParams();
  const item = items.find((item) => item.id === Number(id));

  if (!item) {
    return (
      <main className="detail-page">
        <p>캐릭터를 찾을 수 없습니다</p>
        <Link to="/items">캐릭터 목록으로</Link>
      </main>
    );
  }

  return <main className="detail-page">{/* ... */}</main>;
}
```

---

## 7. 스타일 (CSS)

### 규칙

- 스타일은 **일반 CSS 파일**로 씁니다.
- 색, 글꼴, 간격, 모서리 값은 `src/index.css`의 `:root` **한 곳**에만 두고, 다른 파일에서는 `var(--color-main)`처럼 이름으로 씁니다. 값은 디자인 시스템(DOC_05)을 따릅니다.
- 화면마다 비슷한 색을 새로 만들지 않습니다.
- 클래스 이름은 **BEM**으로 짓습니다.
- 태그 이름(`h3`, `p`)에 바로 스타일을 주지 않습니다. 다른 화면까지 바뀝니다. (`index.css`의 기본 설정은 예외)
- 인라인 스타일(`style={{ ... }}`)은 계산된 값처럼 꼭 필요할 때만 씁니다.

### BEM 이름 짓기

| 부분 | 모양 | 예 |
| --- | --- | --- |
| 덩어리 (Block) | `이름` | `character-card` |
| 안에 든 것 (Element) | `이름__부분` | `character-card__title` |
| 다른 상태 (Modifier) | `이름--상태` | `character-card--soon` |

### 예시

```css
/* src/index.css: 공통 값은 여기에만 */
:root {
  --color-main: #0e5038;
  --color-text: #163729;
  --radius-card: 10px;
}
```

```css
/* src/styles/character-card.css */
.character-card {
  border-radius: var(--radius-card);
  color: var(--color-text);
}

.character-card__image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.character-card--soon {
  border: 2px dashed var(--color-text);
}
```

### 화면 확인

- **1280 × 720(데스크톱 최소 화면)** 에서 글자 잘림과 겹침이 없고, 첫 화면에 꼭 보여야 할 것이 보이는지 확인합니다. 기준은 `05-design-system.md` 4번에 있습니다.
- 모바일 화면(360px)은 도전 기능입니다. 필수가 끝난 뒤에 맞춥니다.

---

## 8. 데이터 관리

### 규칙

- 캐릭터 데이터는 **`src/data/items.js` 한 곳**에서만 관리합니다. 항목 이름은 데이터 정의서(DOC_04)를 그대로 씁니다.
- 화면 코드 안에 데이터를 직접 적지 않습니다.
- `id`는 **겹치지 않는 양의 정수**로 씁니다. 한 번 정한 id는 바꾸지 않습니다.
- 데이터 항목 이름(키)도 2장의 이름 규칙(camelCase)을 따릅니다. `image_url` ✕ → `imageUrl` ○
- 데이터를 추가하거나 고친 뒤에는 목록과 상세 화면을 열어 7명이 모두 나오는지 확인합니다.

### 예시

```js
// src/data/items.js
import questionMarkImage from "../assets/images/question-mark.png";

export const items = [
  {
    id: 1,
    name: "물음표",
    category: "질문 코치",
    imageUrl: questionMarkImage,
    description: "먼저 답하고, 다음 질문을 건네는 친구",
    // 나머지 항목은 DOC_04 참고
  },
];
```

---

## 9. 주석

### 규칙

- 주석에는 **"왜"** 이렇게 했는지만 씁니다.
- **"무엇"을 하는지는 이름으로** 드러나게 합니다. 이름으로 설명이 안 되면 이름을 먼저 고칩니다.
- 쓰지 않는 코드는 주석으로 남기지 말고 지웁니다. 지난 기록은 git에 남아 있습니다.
- 나중에 할 일은 `// TODO: 내용` 형식으로 씁니다.

### 예시

```js
// ✕ 코드를 그대로 읽은 주석
// 복사됨을 true로 바꾼다
setIsCopied(true);

// ○ 이유를 알려 주는 주석
// 화면이 다시 그려질 때 추천이 바뀌지 않게 컴포넌트 함수 밖에서 한 번만 뽑습니다.
const recommendedItems = pickRandomItems(items);
```

---

## 10. PR 올리기 전 체크리스트

PR을 올리기 전에 아래를 확인합니다.

- [ ] `npm run lint`에 오류가 없습니다.
- [ ] 저장해서 코드 모양을 정리했습니다. (Prettier 설치 후)
- [ ] 이름만 보고 뜻을 알 수 있습니다. (`data`, `temp`, `a` 같은 이름이 없습니다.)
- [ ] `console.log`가 남아 있지 않습니다.
- [ ] 숫자를 그냥 쓴 곳이 없습니다.
- [ ] 쓰지 않는 코드나 주석 처리한 코드가 없습니다.
- [ ] `npm run build`가 통과합니다.
- [ ] 1280 × 720에서 화면이 깨지지 않습니다.
- [ ] PR의 base가 `dev`입니다.
