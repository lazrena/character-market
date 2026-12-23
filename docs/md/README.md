# 캐릭터 agent.md 모음

> 초안입니다. 문장은 새로 쓴 것이며 검증된 agent.md에서 가져오지 않았습니다. AI에 붙여 시험하지 않았습니다.
> `mcallister`는 따로 받은 `운동 코치.txt`로 바꿨고, 아래 공통 뼈대를 따르지 않습니다.

**사이트에는 `이름-ko.md`(한국어)를 넣습니다.** 화면에 보이고 복사되는 글도 한국어입니다. `이름.md`(영어)는 한/영 비교(도전)를 만들 때 씁니다.

화면에 옮겨 넣는 법, 소개 한 줄, 말풍선 글은 [site-content.md](./site-content.md)에 있습니다.

`mcallister`는 원본에 앱 전용 기록 기능이 있어 복사해 써도 그 부분이 동작하지 않습니다. 그래서 사이트에는 다섯 칸에 맞춘 **`mcallister-web-ko.md`**를 넣습니다. 원본은 그대로 두었습니다.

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
| `vibe-yoon` | 윤민수 | Build loop 외 | 개발용 agent.md |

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
