# 데이터 정의서

| 항목 | 내용 |
| --- | --- |
| 산출물 ID | DOC_04 |
| 범위 | 화면을 채울 데이터의 모양과 개수 |
| 범위 밖 | 후보를 만드는 프롬프트 (DOC_06), 레퍼런스 (DOC_07) |
| 상태 | 검토 중 |
| 버전 | 1.0 |
| 작성 | 박태희, 한석규 |
| 코드 위치 | 캐릭터 내용은 `src/data/items.js`, 주사위 데이터(도전)는 `src/data/` |

## 1. 필수: 캐릭터 7명

캐릭터 내용은 **`src/data/items.js` 한 곳에** 적는다. 목록, 상세, 메인 추천이 모두 이 파일을 쓴다. 넣을 글은 `docs/md/`에 있다.

### items.js 항목

**이름은 아래 그대로 쓴다.** 바꾸려면 먼저 이 표를 고치고 팀에 알린다.

| 항목 | 형태 | 설명 | 예시 (오비서) |
| --- | --- | --- | --- |
| `id` | 숫자 | 데이터를 찾는 번호. 1~7, 겹치지 않음. 화면에는 보이지 않음 | `5` |
| `name` | 글자 | 이름 | `"오비서"` |
| `category` | 글자 | 잘하는 일 | `"할 일 정리"` |
| `imageUrl` | 글자 | `import`로 불러온 이미지. 파일은 `src/assets/images/`에 둔다 | `secretaryOhImage` |
| `description` | 글자 | 소개 한 줄 (목록 카드) | `"오늘 할 세 가지와 지금 시작할 하나를 골라 주는 비서"` |
| `hashtags` | 글자 목록 3개 | 칩. `#`은 빼고 적음 | `["오늘세가지", "결론먼저", "정중한말투"]` |
| `headline` | 글자 | 상세의 큰 제목 | `"할 일이 쌓였을 때 지금 할 하나를 골라 주는 비서"` |
| `sections` | 묶음 목록 5개 | 역할·말투·할 일·규칙·금지 순서. 아래 표 | - |
| `example` | 글자 | agent.md의 `## 예시`. 화면에는 안 보이고 복사할 때만 들어감 | - |

`sections` 한 칸의 모양

| 항목 | 설명 |
| --- | --- |
| `name` | `"역할"` `"말투"` `"할 일"` `"규칙"` `"금지"` |
| `text` | 그 칸의 글. 호칭 자리는 `{호칭}`으로 적는다 |
| `guide` | 말풍선 글 |

```js
// src/data/items.js
import secretaryOhImage from "../assets/images/secretary-oh.png";

export const items = [
  {
    id: 5,
    name: "오비서",
    category: "할 일 정리",
    imageUrl: secretaryOhImage,
    description: "오늘 할 세 가지와 지금 시작할 하나를 골라 주는 비서",
    hashtags: ["오늘세가지", "결론먼저", "정중한말투"],
    headline: "할 일이 쌓였을 때 지금 할 하나를 골라 주는 비서",
    sections: [
      { name: "역할", text: "...", guide: "..." },
      { name: "말투", text: '- 사용자 호칭: "{호칭}"\n...', guide: "..." },
      // 할 일, 규칙, 금지
    ],
    example: "...",
  },
  // ... 모두 7명
];
```

상세에서 찾는 법: 주소의 `id`는 글자라서 숫자로 바꿔 비교한다.

```js
const { id } = useParams();
const item = items.find((item) => item.id === Number(id));
// item이 없으면 "캐릭터를 찾을 수 없습니다"를 보여 준다
```

### 넣을 글은 어디서 가져오나

| 화면에 넣을 것 | 어디에 보이나 | 가져올 곳 |
| --- | --- | --- |
| 이름, 잘하는 일 | 목록 카드, 상세 카드 | `md/site-content.md` |
| 소개 한 줄, 칩 3개 | 목록 카드, 상세 위쪽 | `md/site-content.md` |
| 이미지 | 목록 카드, 상세 카드 | `src/assets/images/` 폴더 (준비 중) |
| agent.md 5칸 | 상세 오른쪽 | `md/*-ko.md` |
| 말풍선 설명 5개 | 상세 왼쪽 | `md/site-content.md` |

| 번호 | 이름 | 잘하는 일 | 파일 |
| --- | --- | --- | --- |
| 1 | 물음표 | 질문 코치 | `question-mark-ko.md` |
| 2 | 메타뭉 | 이해 확인 | `metamoong-ko.md` |
| 3 | 이선생 | 시험 공부 | `teacher-lee-ko.md` |
| 4 | 심리상 | 고민 들어 주기 | `simlisang-ko.md` |
| 5 | 오비서 | 할 일 정리 | `secretary-oh-ko.md` |
| 6 | 윤민수 | #바이브코딩 | `vibe-yoon-ko.md` |
| 7 | 최 맥컬리스터 | 운동 코치 | `mcallister-web-ko.md` |

## 2. 필수: 상품 카드에 넘기는 값

`CharacterCard`에 `id`(상세 링크용), `imageUrl`, `name`, `description`(소개 한 줄), `hashtags`(칩 3개)를 넘긴다.

---

# 아래는 도전 (필수가 끝난 뒤에 본다)

주사위를 만들 때 쓰는 데이터다. 초안은 `docs/data-draft/`에 있다.

## 4. Trait (`traits.js`, 성격)

| 필드 | 타입 | 설명 | 예시 |
| --- | --- | --- | --- |
| id | string | 영문 id | `ballpark-gallery` |
| label | string | 칩에 보이는 말 | `야갤 죽돌이인` |
| labelEn | string | 영어 원문에 들어갈 말 | `terminally online baseball forum regular` |
| toneKo | string | 말투 지시 한 줄 | `'ㄹㅇㅋㅋ', '팩트임'으로 짧게 끊어 말한다.` |
| toneEn | string | 위 문장의 영어 | `Talk in clipped forum style.` |
| mood | string | `normal` `funny` `weird` | `weird` |
| weight | number | 뽑힐 확률. 클수록 자주 | `4` |
| lines | string[] | 카드에 나올 대사 5개. `{호칭}`이 한 번 들어감 | `{호칭}, 경기 끝. 저장 안 했으면 몰수패임 ㅅㄱ` |

## 5. Title (`titles.js`, 호칭)

| 필드 | 타입 | 설명 | 예시 |
| --- | --- | --- | --- |
| id | string | 영문 id | `haengnim` |
| label | string | 부르는 말 | `행님~` |
| mood | string | `normal` `funny` `weird` | `funny` |
| weight | number | 뽑힐 확률 | `3` |

## 6. 뽑는 법과 확률

주사위 한 번에 세 가지를 모두 뽑는다. 칸마다 따로 뽑으면 S급이 약 500번에 1번이라, **등급을 먼저 뽑고** 거기에 맞게 채운다.

| 등급 | 확률 (`GRADE_RATE`) | 멀쩡한 칸 |
| --- | --- | --- |
| SS급 | 1% | 3개, 이름은 레어 |
| S급 | 4% | 3개, 이름은 멋있는 이름 |
| A급 | 15% | 2개 |
| B급 | 30% | 1개 |
| 얼탱이급 | 50% | 0개 |

1. 위 확률로 등급을 뽑는다.
2. A급과 B급은 어느 칸을 멀쩡하게 할지 무작위로 고른다.
3. 멀쩡한 칸: 성격·호칭은 `normal`에서, 이름은 `givenCool` 80% / `rareNames` 20%에서 뽑는다. (S급과 SS급은 표를 따른다)
4. 나머지 칸: 성격·호칭은 `funny`와 `weird`에서 weight대로(약 1 : 2), 이름은 `givenPlain` `givenForeign` `givenCute` `givenSilly`에서 뽑는다.

- S급 이상은 평균 20번에 1번 나온다. 처음 20회 안에 나올 확률은 약 64%, 커피로 한 번 충전한 40회 안에는 약 87%다.
- SS급은 평균 100번에 1번이고, 20회 안에 나올 확률은 약 18%다.
- 난이도를 바꾸려면 `GRADE_RATE` 숫자만 고친다.

## 7. NamePiece (`name-pieces.js`)

| 필드 | 개수 | 설명 | 예시 |
| --- | --- | --- | --- |
| surnameCommon | 40 | 흔한 성 | `김` |
| surnameRare | 40 | 실제로 있는 특이한 성 | `제갈` |
| givenPlain | 50 | 구수한 한국 이름 | `춘식` |
| givenForeign | 25 | 외국 이름 | `제임스` |
| givenCute | 25 | 귀여운 이름 | `두부` |
| givenCool | 25 | 멋있는 이름 | `청룡` |
| givenSilly | 25 | 바보 같은 이름 | `빙구` |
| rareNames | 30 | 레어템. 통째로 나오는 유명한 이름 | `홍길동` |
| blockedNames | 10 | 비하나 욕으로 읽혀서 다시 뽑을 이름 | `홍어벙` |

성 80개 중 하나와 이름 150개 중 하나를 띄어쓰기 없이 붙인다. 예: `제갈` + `춘식` = `제갈춘식`. 가장 긴 이름은 7글자다.

레어 이름은 성을 붙이지 않고 통째로 나온다.

## 8. 메인 화면 내용 (필수, `HomePage`에 직접 적기)

| 이름 | 모양 | 채우는 법 |
| --- | --- | --- |
| heroAgentList | `{ id, imageUrl, imageAlt, line }[]` | 이상한 에이전트, 똑똑한 에이전트 2개. 문구는 SCR_MAIN |
| compareExample | `{ question, basicAnswer, characterId, characterAnswer }` | 실제 AI에 넣어 받은 대답. 캐릭터는 오비서(`characterId: 5`) |
| faqList | `{ id, question, answer }[]` | SCR_MAIN의 Q&A 표 |

## 9. 넣기 전 확인

1. 한국어와 영어의 줄 수가 같은가
2. `{호칭}`이 대사마다 한 번 있고 바로 뒤가 쉼표인가
3. id가 겹치지 않는가
4. weight가 mood와 맞는가
5. 사람이 소리 내어 읽어 보고 어색한 것을 뺐는가

## 개정

| 버전 | 날짜 | 바뀐 곳 | 이유 |
| --- | --- | --- | --- |
| 0.1 | 2026-12-21 | 없음 | 초안 |
| 0.2 | 2026-12-22 | 전체 | 발제 필수 칸에 맞추고, 와이어프레임에 나온 칸과 개수를 정함 |
| 0.3 | 2026-12-22 | 4, 5, 6 | 정상이 희귀하게 나오도록 확률을 바꿈 |
| 0.4 | 2026-12-22 | 1, 7 | 이름을 성 + 이름 방식으로 바꿈 |
| 0.5 | 2026-12-22 | 6, 7 | 등급 확률 추가, 이름 주사위를 필수로 바꿈 |
| 0.6 | 2026-12-22 | 6, 7 | 주사위 하나로 바뀌어 등급을 먼저 뽑는 방식으로 바꿈 |
| 0.7 | 2026-12-22 | 8 | 첫 화면 장면 데이터 추가 |
| 0.8 | 2026-12-22 | 8 | 첫 화면 데이터를 두 에이전트로 바꿈 |
| 0.9 | 2026-12-22 | 1, 2, 3 | 캐릭터 내용을 상세페이지에 직접 적기로 하고, 주사위 데이터는 도전으로 옮김 |
| 1.0 | 2026-12-23 | 1, 2, 8 | 캐릭터 내용을 `items.js` 한 곳에 적기로 하고 항목 이름을 정함 |
