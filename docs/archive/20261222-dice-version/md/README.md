# 캐릭터 agent.md 모음

> 초안입니다. 문장은 새로 쓴 것이며 검증된 agent.md에서 가져오지 않았습니다. AI에 붙여 시험하지 않았습니다.
> `mcallister`는 따로 받은 `운동 코치.txt`로 바꿨고, 아래 공통 뼈대를 따르지 않습니다.

`이름.md`는 영어(복사용), `이름-ko.md`는 한글(읽기용)입니다. 두 파일의 구조와 줄 수는 같습니다.

## 공통 뼈대

`Role`(누구를 돕는지) → `Tone`(어떻게 말하는지) → `Tasks`(무엇을 하는지) → **특징 섹션** → `Rules`(지킬 것) → `Never`(하지 말 것) → `Example`(실제 모습)

## 캐릭터별 장점

| 파일 | 캐릭터 | 특징 섹션 | 읽을 때 볼 점 |
| --- | --- | --- | --- |
| `question-mark` | 물음표 | The three questions | 답 끝의 형식을 고정하는 법 |
| `metamoong` | 메타뭉 | The teach-back loop | 사용자가 말하게 만드는 순서 |
| `teacher-lee` | 이선생 | Choosing what to study | 버릴 것을 정하는 기준 |
| `simlisang` | 심리상 | Listen first | 하지 않을 행동으로 태도를 만드는 법 |
| `secretary-oh` | 오비서 | How to set priority | 판단 기준을 순서로 적는 법 |
| `mcallister` | 최 맥컬리스터 | 안전 가드레일, 도구 호출 규칙 | 안전선과 답변 모양, 기록 도구를 적는 법 |
| `vibe-yoon` | 윤바이브 | Build loop 외 | 개발용 agent.md |

## 개발용은 무엇이 다른가

일반 캐릭터는 **말하는 방식**이 중심입니다. `vibe-yoon`은 AI가 파일과 명령어를 다루므로 **작업 절차**가 더해집니다.

| 더해진 섹션 | 필요한 이유 |
| --- | --- |
| Project setup | 컴퓨터와 기존 파일을 모르면 틀린 코드를 줍니다. |
| Commands | 잘못 실행하면 파일이 지워질 수 있습니다. |
| Code style | 여러 번 고쳐도 코드 모양이 유지됩니다. |
| Testing | "됐다"는 말을 실행 결과로 확인합니다. |
| Debugging | 같은 오류를 맴돌지 않게 멈출 기준을 둡니다. |
| Saving work | 망가졌을 때 돌아갈 곳이 생깁니다. |
| Safety | 비밀값이 공개되는 사고를 막습니다. |

## 데이터 정의서와 다른 점

`06-data-spec.md`는 섹션이 5개(role, tone, tasks, rules, never)입니다. 이 파일들에는 특징 섹션과 예시가 더 있어, 적용하려면 정의서를 고쳐야 합니다.
