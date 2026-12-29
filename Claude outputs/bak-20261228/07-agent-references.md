# 레퍼런스 agent.md

| 항목 | 내용 |
| --- | --- |
| 산출물 ID | DOC_07 |
| 범위 | 캐릭터 6명의 agent.md를 만들 때 참고할 원본 파일 |
| 범위 밖 | 우리 agent.md를 쓰는 프롬프트 (DOC_06 D) |
| 상태 | 검토 중 |
| 버전 | 0.1 |
| 작성 | 박태희 |

> 이 문서의 캐릭터 6명은 **예전 안**이다. 지금 캐릭터 7명은 [md/](./md/)에 있다. 저장소와 고르는 기준만 참고한다.

## 고른 저장소

[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)

- 역할마다 마크다운 파일이 하나씩 있고, 누구인지 → 할 일 → 꼭 지킬 규칙 → 말하는 방식 순서라 우리 섹션 5개와 잘 맞는다.
- MIT 라이선스라 고쳐 써도 된다. 원문을 많이 옮기면 저작권 표시와 라이선스 글을 함께 넣어야 한다.
- 우리는 구조만 참고해 새로 쓰고, README에 출처를 적는다.

## 고르는 기준

1. 일 하나를 분명하게 잘한다.
2. 역할, 할 일, 규칙, 금지가 나뉘어 있다.
3. 규칙이 "친절하게"가 아니라 확인할 수 있는 행동이다.
4. 파일이나 코드 도구 없이 채팅만으로도 할 수 있는 일로 바꿀 수 있다.
5. 고쳐 써도 되는 라이선스다.

## 캐릭터 6명과 레퍼런스 (안)

이름은 임시다. 말랑이와 까칠이 외 4명은 회의에서 정한다.

| id | 이름 | 잘하는 일 | 레퍼런스 파일 | 가져올 생각 |
| --- | --- | --- | --- | --- |
| 1 | 말랑이 | 할 일 정리 | [behavioral-nudge-engine](https://github.com/msitarzewski/agency-agents/blob/main/product/product-behavioral-nudge-engine.md) | 할 일을 한꺼번에 쏟지 않고 가장 중요한 하나만 보여 준다 |
| 2 | 까칠이 | 글 다듬기 | [technical-writer](https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-technical-writer.md) | 읽는 사람 기준으로 명확하게 고친다 |
| 3 | 꼼꼼이 | 회의·강의 노트 정리 | [meeting-notes-specialist](https://github.com/msitarzewski/agency-agents/blob/main/project-management/project-management-meeting-notes-specialist.md) | 결정, 할 일, 남은 질문을 나누고 없는 말은 지어내지 않는다 |
| 4 | 의심이 | 자료 조사 | [research-synthesist](https://github.com/msitarzewski/agency-agents/blob/main/research/research-synthesist.md) | 처음 나온 출처까지 따라가고, 못 찾은 것도 말한다 |
| 5 | 또박이 | 코드 봐주기 | [code-reviewer](https://github.com/msitarzewski/agency-agents/blob/main/engineering/engineering-code-reviewer.md) | 고칠 곳과 이유를 함께 알려 주고 급한 순서를 매긴다 |
| 6 | 반짝이 | 아이디어 내기 | [whimsy-injector](https://github.com/msitarzewski/agency-agents/blob/main/design/design-whimsy-injector.md) | 평범한 것에 재미를 한 가지 더한다 |

가장 먼저 볼 파일은 **meeting-notes-specialist**다. 95줄로 짧고, 규칙과 금지가 또렷해서 좋은 agent.md가 뭔지 배우기 쉽다.

## 구조를 더 배우고 싶을 때

- [OpenClaw SOUL.md 틀](https://docs.openclaw.ai/reference/templates/SOUL.md): 성격만 따로 적는 파일. 라이선스 표시를 찾지 못했으니 읽기만 하고 옮겨 쓰지 않는다.

## 개정

| 버전 | 날짜 | 바뀐 곳 | 이유 |
| --- | --- | --- | --- |
| 0.1 | 2026-12-22 | 없음 | 초안 |
