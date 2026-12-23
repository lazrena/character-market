# 데이터 정의서

| 항목 | 내용 |
| --- | --- |
| 산출물 ID | DOC_04 |
| 범위 | 화면을 채울 데이터의 모양과 개수 |
| 범위 밖 | 후보를 만드는 프롬프트 (DOC_06), 레퍼런스 (DOC_07) |
| 상태 | 검토 중 |
| 버전 | 0.8 |
| 작성 | 박태희, 한석규 |
| 코드 위치 | `src/data/` (데이터는 이 폴더 한 곳에서만 관리) |

## 1. 만들 것과 개수

| 파일 | 내용 | 개수 | 구분 | 프롬프트 |
| --- | --- | --- | --- | --- |
| `items.js` | 캐릭터와 agent.md | 6명 | 필수 | DOC_06 D |
| `traits.js` | 성격 + 대사 | 성격 30개 × 대사 5개 = 150개 | 필수 | DOC_06 A |
| `titles.js` | 호칭 | 50개 | 필수 | DOC_06 B |
| `site-content.js` | 메인 비교 예시, Q&A, 후기 | 1개, 4개, 실제 받은 만큼 | 필수 | 사람이 직접 |
| `name-pieces.js` | 성, 이름 | 성 80개 × 이름 150개 = 약 12,000가지 | 필수 | DOC_06 C |

성격 30 × 호칭 50 = 1,500가지 조합이고, 대사까지 치면 7,500가지다.
100개씩 뽑지 않는 이유: 비슷한 말이 늘고, 사람이 다 읽고 고를 시간이 없다. 모자라면 같은 프롬프트로 더 뽑아 붙인다.

## 2. Character (`items.js`)

앞의 5칸은 발제 문서의 필수 칸이라 이름을 바꾸지 않는다.

| 필드 | 타입 | 설명 | 예시 |
| --- | --- | --- | --- |
| id | number | 고유 번호, 주소에 씀 | `1` |
| name | string | 기본 이름 | `말랑이` |
| category | string | 잘하는 일. 역할 태그로 보임 | `할 일 정리` |
| imageUrl | string | 이미지 주소 | `/images/malang.png` |
| description | string | 성격 한 줄. 목록 카드에 보임 | `서두르지 않고 하나씩 같이 정리해 주는 친구` |
| headline | string | 상세 큰 제목. 뒤에 이름이 붙음 | `할 일 많을 때 옆에서 느긋하게 정리해 주는 친구` |
| hashtags | string[] | 칩 3개, 해시태그 | `['막막할때', '다정한말투', '짧은답']` |
| isRecommended | boolean | 메인 추천 카드에 보일지. 3명만 `true` | `true` |
| defaultTrait | Trait | 주사위를 굴리기 전 성격과 대사 | 아래 4 |
| defaultTitle | Title | 주사위를 굴리기 전 호칭 | 아래 5 |
| sections | AgentSection[] | agent.md 섹션 5개 | 아래 3 |

## 3. AgentSection (agent.md 섹션)

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| key | string | `role` `tone` `tasks` `rules` `never` (역할·말투·할 일·규칙·금지) |
| linesKo | string[] | 한국어 줄 (읽기용) |
| linesEn | string[] | 영어 줄 (복사됨). **한국어와 줄 수가 같아야 한다** |
| roleNote | string | 이 섹션이 하는 일 (설명 줄) |
| changeNote | string | 바꾸면 달라지는 점 (설명 줄) |

글자 안에 넣는 자리표시

| 자리표시 | 들어가는 것 | 쓰는 곳 |
| --- | --- | --- |
| `{이름}` | 지금 캐릭터 이름 | role |
| `{성격}` `{성격 설명}` | 한국어는 label·toneKo, 영어는 labelEn·toneEn | tone |
| `{호칭}` | 지금 호칭 (영어 줄에도 한국어 그대로) | tone, 대사 |

이름과 호칭이 매번 바뀌므로 바로 뒤에 조사(은/는, 이/가, 야)를 붙이지 않는다.
`너는 {이름}이야` ✕ → `이름: {이름}` ○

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

## 8. 메인 화면 내용 (`site-content.js`)

| 이름 | 모양 | 채우는 법 |
| --- | --- | --- |
| heroAgentList | `{ id, imageUrl, imageAlt, line }[]` | 이상한 에이전트, 똑똑한 에이전트 2개. 문구는 SCR_MAIN |
| compareExample | `{ question, basicAnswer, characterId, characterAnswer }` | 실제 AI에 넣어 받은 대답 |
| faqList | `{ id, question, answer }[]` | 팀이 직접 |
| reviewList | `{ id, text, writer, characterId }[]` | 실제로 써 본 사람만. 없으면 빈 배열 |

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
