# Code Convention

> **한 줄 원칙**: 코드 모양은 도구가 맞추고, 이름과 구조는 사람이 지킵니다.

이 문서는 AI Persona Marketplace 팀의 코드 작성 약속입니다.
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
6. [TypeScript](#6-typescript)
7. [스타일 (Tailwind)](#7-스타일-tailwind)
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
| **prettier-plugin-tailwindcss** | Tailwind 클래스 순서를 자동 정렬합니다. |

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

> 현재 레포에는 Prettier와 ESLint가 아직 설치되어 있지 않습니다. 설정 담당자가 설치와 설정 파일 커밋을 맡습니다.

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
| 파일 | 소문자 + 하이픈(kebab-case) | `character-card.tsx` | `CharacterCard.tsx`, `card1.tsx` |
| 컴포넌트 | 대문자로 시작(PascalCase) | `CharacterCard` | `characterCard`, `Card1` |
| 변수 | 소문자로 시작(camelCase), 명사 | `characterList`, `selectedTone` | `data`, `arr`, `a`, `temp` |
| 함수 | 소문자로 시작, 동사로 시작 | `getCharacter`, `rollDice` | `character`, `dice` |
| 이벤트 함수 | `handle` + 대상 + 동작 | `handleDiceClick` | `click`, `onClick2` |
| 참/거짓 값 | `is`, `has`, `can`으로 시작 | `isLoading`, `hasSkill`, `canCopy` | `loading`, `flag`, `check` |
| 상수 | 대문자 + 밑줄(UPPER_SNAKE_CASE) | `MAX_ROLL_COUNT` | `max`, `maxRollCount` |
| 타입 | 대문자로 시작 | `Character`, `ToneOption` | `character`, `ICharacter` |
| 배열 | 복수형 또는 `~List` | `characters`, `skillList` | `character`, `skillArr` |

### 예시

```tsx
// ✕ 나쁜 예: 무엇인지 알 수 없습니다.
const d = getData();
const f = true;
function click() {}

// ○ 좋은 예: 이름만 읽어도 뜻이 보입니다.
const characters = getCharacters();
const isDiceRolling = true;
function handleDiceClick() {}
```

### 이벤트 함수와 props 이름

- 컴포넌트 **안에서 만드는 함수**는 `handle~`로 씁니다.
- 부모에게서 **props로 받는 함수**는 `on~`으로 씁니다.

```tsx
// 부모
<DiceButton onRoll={handleRoll} />

// 자식
function DiceButton({ onRoll }: DiceButtonProps) {
  return <button onClick={onRoll}>주사위 굴리기</button>;
}
```

---

## 3. 파일과 폴더

```
src/
├─ app/           # 화면(페이지). Next.js App Router 규칙을 따릅니다.
├─ components/    # 여러 화면에서 쓰는 컴포넌트
├─ data/          # 캐릭터, 호칭, 말투, 성격, 스킬 데이터
├─ lib/           # 화면과 상관없는 함수 (랜덤 뽑기, agent.md 만들기 등)
└─ types/         # 공통 타입
public/
└─ characters/    # 캐릭터 이미지
```

> `lib/`, `types/` 폴더는 필요해지면 만듭니다.

### 규칙

- **컴포넌트 1개 = 파일 1개**입니다. 파일 이름과 컴포넌트 이름을 맞춥니다.
  - `character-card.tsx` 안에는 `CharacterCard`가 있습니다.
- 한 화면에서만 쓰는 컴포넌트는 그 화면 폴더 가까이에 두고, 두 곳 이상에서 쓰면 `components/`로 옮깁니다.
- 이미지 파일 이름도 소문자 + 하이픈으로 씁니다. `Cute Cat.PNG` → `cute-cat.png`

---

## 4. 컴포넌트 작성

### 규칙

- 컴포넌트는 **한 가지 역할**만 합니다. 200줄이 넘어가면 나눌 수 있는지 살펴봅니다.
- props의 모양은 `type`으로 정의합니다.
- 반복해서 그리는 목록에는 `key`로 **고유한 id**를 씁니다. 배열 순서(index)는 쓰지 않습니다.
- `"use client"`는 버튼 클릭이나 상태(useState)가 필요한 컴포넌트에만 붙입니다.

### 예시

```tsx
type CharacterCardProps = {
  character: Character;
};

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article className="rounded-xl border p-4">
      <h3>{character.name}</h3>
      <p>{character.description}</p>
    </article>
  );
}
```

```tsx
// ✕ index를 key로 쓰면 순서가 바뀔 때 화면이 꼬일 수 있습니다.
characters.map((character, index) => <CharacterCard key={index} character={character} />);

// ○ 고유한 id를 씁니다.
characters.map((character) => <CharacterCard key={character.id} character={character} />);
```

---

## 5. 함수 작성

### 규칙

1. **함수 1개 = 한 가지 일**입니다. 이름에 "그리고(and)"가 들어가면 둘로 나눕니다.
2. **숫자를 그냥 쓰지 않습니다.** 의미 있는 이름의 상수로 만듭니다.
3. **조건이 안 맞으면 먼저 빠져나옵니다(early return).** if 안에 if가 겹겹이 쌓이지 않게 합니다.
4. **`console.log`는 확인이 끝나면 지우고 커밋합니다.**

### 예시: 숫자에 이름 붙이기

```ts
// ✕ 10이 무슨 뜻인지 모릅니다.
if (rollCount > 10) return;

// ○ 이름만 보고 뜻을 알 수 있습니다.
const MAX_ROLL_COUNT = 10;
if (rollCount > MAX_ROLL_COUNT) return;
```

### 예시: 먼저 빠져나오기

```ts
// ✕ 안쪽으로 계속 들어갑니다.
function copyAgentMarkdown(markdown: string) {
  if (markdown) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(markdown);
    }
  }
}

// ○ 안 되는 경우를 먼저 걸러 냅니다.
function copyAgentMarkdown(markdown: string) {
  if (!markdown) return;
  if (!navigator.clipboard) return;

  navigator.clipboard.writeText(markdown);
}
```

### 예시: 한 가지 일만 하기

```ts
// ✕ 뽑기와 문서 만들기를 한 함수가 다 합니다.
function rollAndMakeMarkdown() { /* ... */ }

// ○ 나눠 두면 각각 테스트하고 재사용하기 쉽습니다.
function rollPersona(): Persona { /* ... */ }
function createAgentMarkdown(persona: Persona): string { /* ... */ }
```

---

## 6. TypeScript

### 규칙

- **`any`를 쓰지 않습니다.** `any`를 쓰면 TypeScript를 쓰는 의미가 사라집니다.
- 데이터 모양은 **`type`으로 먼저 정하고** 코드를 씁니다.
- 여러 파일에서 쓰는 타입은 한 곳(`src/types/`)에 모읍니다.
- 정해진 값 중 하나만 들어가는 경우에는 문자열 유니언 타입을 씁니다.

### 예시

```ts
// 정해진 값 중 하나만 들어갑니다.
type Speech = "반말" | "존댓말" | "극공손체";

type Character = {
  id: number;
  name: string;
  category: string;
  imageUrl: string;
  description: string;
  tone: string;
};
```

```ts
// ✕
function getCharacter(id: any): any {}

// ○
function getCharacter(id: number): Character | undefined {}
```

---

## 7. 스타일 (Tailwind)

### 규칙

- 스타일은 **Tailwind 클래스**로 씁니다.
- 모든 화면에 공통으로 쓰는 것(글꼴, 배경색, 기본 여백)만 `globals.css`에 둡니다.
- 색과 글꼴은 팀에서 정한 값만 씁니다. 화면마다 비슷한 색을 새로 만들지 않습니다.
- 같은 클래스 묶음이 세 곳 이상 반복되면 컴포넌트로 만듭니다.
- 인라인 스타일(`style={{ ... }}`)은 계산된 값처럼 꼭 필요할 때만 씁니다.

### 화면 확인

- **360px(모바일)**과 **1280px(데스크톱)** 너비에서 글자 잘림과 겹침이 없는지 확인합니다.

---

## 8. 데이터 관리

### 규칙

- 캐릭터, 호칭, 말투, 성격, 스킬 데이터는 **`src/data` 한 곳**에서만 관리합니다.
- 화면 코드 안에 데이터를 직접 적지 않습니다.
- `id`는 **겹치지 않는 양의 정수**로 씁니다. 한 번 정한 id는 바꾸지 않습니다.
- 데이터 항목 이름(키)도 2장의 이름 규칙(camelCase)을 따릅니다. `image_url` ✕ → `imageUrl` ○
- 데이터를 추가하거나 고친 뒤에는 `npm test`로 검사합니다.

### 예시

```json
{
  "id": 1,
  "name": "말랑이",
  "category": "친구",
  "imageUrl": "/characters/mallang.svg",
  "description": "늘 칭찬부터 해 주는 다정한 친구입니다."
}
```

---

## 9. 주석

### 규칙

- 주석에는 **"왜"** 이렇게 했는지만 씁니다.
- **"무엇"을 하는지는 이름으로** 드러나게 합니다. 이름으로 설명이 안 되면 이름을 먼저 고칩니다.
- 쓰지 않는 코드는 주석으로 남기지 말고 지웁니다. 지난 기록은 git에 남아 있습니다.
- 나중에 할 일은 `// TODO: 내용` 형식으로 씁니다.

### 예시

```ts
// ✕ 코드를 그대로 읽은 주석
// 카운트를 1 더한다
rollCount += 1;

// ○ 이유를 알려 주는 주석
// 같은 조합이 연속으로 나오지 않게 직전 결과를 제외하고 뽑습니다.
const nextTone = pickRandom(tones, previousTone);
```

---

## 10. PR 올리기 전 체크리스트

PR을 올리기 전에 아래를 확인합니다.

- [ ] ESLint 빨간 줄이 없습니다.
- [ ] 저장해서 Prettier로 정리했습니다.
- [ ] 이름만 보고 뜻을 알 수 있습니다. (`data`, `temp`, `a` 같은 이름이 없습니다.)
- [ ] `any`, `console.log`가 남아 있지 않습니다.
- [ ] 숫자를 그냥 쓴 곳이 없습니다.
- [ ] 쓰지 않는 코드나 주석 처리한 코드가 없습니다.
- [ ] `npm test`와 `npm run build`가 통과합니다.
- [ ] 360px, 1280px에서 화면이 깨지지 않습니다.
