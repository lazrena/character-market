# 데이터 정의서

| 항목 | 내용 |
| --- | --- |
| 산출물 ID | DOC_04 |
| 범위 | 화면의 `{{ }}` 자리표시를 채울 데이터의 모양. 캐릭터, agent.md 섹션, 랜덤 후보 |
| 범위 밖 | 실제 캐릭터 내용 (데이터 파일에 직접 넣는다) |
| 상태 | 작성 전 |
| 버전 | 0.1 |
| 작성 | 박태희, 한석규 |
| 코드 위치 | `src/data/` (데이터는 이 폴더 한 곳에서만 관리) |

## 1. Character (캐릭터 1명)

| 필드 | 타입 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- | --- |
| id | string | O | 주소에 쓰는 영문 id | `malang` |
| name | string | O | 기본 이름 | `말랑이` |
| roleTag | string | O | 역할 태그 | `휴식 코치` |
| hashtags | string[] | O | 해시태그 3개 | `['막막할때', '다정한말투', '짧은답']` |
| headline | string | O | 상세 큰 제목 | `할 일 많을 때 옆에서 느긋하게 정리해 주는 친구` |
| imageUrl | string | O | 이미지 경로 | `/images/malang.png` |
| defaultLine | string | O | 주사위 전 기본 대사 | `천천히 해도 괜찮아요.` |
| sections | AgentSection[] | O | agent.md 섹션 5개 | 아래 2 |

## 2. AgentSection (agent.md 섹션)

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| key | `'role'` `'tone'` `'tasks'` `'rules'` `'never'` | 섹션 종류 (역할·말투·할 일·규칙·금지) |
| linesKo | string[] | 한국어 줄 (읽기용) |
| linesEn | string[] | 영어 원문 줄 (복사됨). **한국어와 줄 수가 같아야 한다** |
| roleNote | string | 이 섹션이 하는 일 (주석 줄로 보임) |
| changeNote | string | 바꾸면 달라지는 점 (주석 줄로 보임) |

## 3. RandomOption (주사위 후보)

| 필드 | 타입 | 설명 | 예시 |
| --- | --- | --- | --- |
| id | string | 후보 id | `calm` |
| label | string | 화면에 보이는 값 | `느긋한` |
| labelEn | string | 영어 원문에 들어갈 값 | `calm` |
| line | string | 대사 예시 (성격만) | `천천히 해도 괜찮아요.` |
| weight | number | 뽑힐 확률. 1~5, 클수록 자주 | `3` |

| 후보 묶음 | 개수 | 범위 |
| --- | --- | --- |
| 성격 | {{10}}개 | {{캐릭터마다 / 공통 중 미정}} |
| 호칭 | {{10}}개 | 공통 |
| 이름 조각 (하면 좋음) | 앞 1~2글자 10개, 뒤 1글자 10개 | 공통 |

## 4. 코드 예시 (JavaScript)

레포가 JavaScript라서 JSDoc 주석으로 모양을 적는다. TypeScript로 바꿀지는 {{미정: 한석규 확인}}

```js
// src/data/characters.js

/**
 * @typedef {'role' | 'tone' | 'tasks' | 'rules' | 'never'} SectionKey
 *
 * @typedef {Object} AgentSection
 * @property {SectionKey} key
 * @property {string[]} linesKo
 * @property {string[]} linesEn
 * @property {string} roleNote
 * @property {string} changeNote
 *
 * @typedef {Object} Character
 * @property {string} id
 * @property {string} name
 * @property {string} roleTag
 * @property {string[]} hashtags
 * @property {string} headline
 * @property {string} imageUrl
 * @property {string} defaultLine
 * @property {AgentSection[]} sections
 */

/** @type {Character[]} */
export const characterList = [
  // { id: 'malang', name: '말랑이', ... }
];
```

## 5. 데이터 만드는 법

1. LLM 프롬프트로 후보 초안을 만든다. (프롬프트: {{링크 넣기}})
2. 사람이 읽고 고쳐서 `src/data/`에 넣는다.
3. 넣기 전 확인: 한국어·영어 줄 수가 같은가, weight가 비어 있지 않은가, 금지된 표현은 없는가.

## 개정

| 버전 | 날짜 | 바뀐 곳 | 이유 |
| --- | --- | --- | --- |
| 0.1 | 2026-12-21 | 없음 | 초안 |
