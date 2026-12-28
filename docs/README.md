# 산출물 목차 (docs)

**기획 확정본이 원본이다.** 이 폴더는 확정본을 개발할 수 있게 자세히 푼 문서다. 다르면 [기획 확정본](https://claude.ai/artifact/886hWqcMxqLypVConJv97z)을 따른다. 단, 2026-12-28에 배포한 화면과 다르면 배포한 화면과 이 폴더의 문서를 따른다.
기획·요구사항 담당: 박태희

## 문서 목록

| ID | 문서 | 범위 | 상태 | 마감 |
| --- | --- | --- | --- | --- |
| DOC_00 | [README.md](./README.md) | 목차, 규칙 | 확정 | - |
| DOC_01 | [01-prd.md](./01-prd.md) | 왜, 누구를 위해, 무엇을 | 검토 중 | 12/22 (12/28 고침) |
| DOC_02 | [02-information-architecture.md](./02-information-architecture.md) | 페이지 구조, 이동 흐름 | 검토 중 | 12/22 (12/28 고침) |
| DOC_03 | [03-requirements.md](./03-requirements.md) | 요구사항 (기능명세 포함) | 검토 중 | 12/22 (12/28 고침) |
| SCR_MAIN | [screens/SCR_MAIN.md](./screens/SCR_MAIN.md) | 메인 화면 | 확정 | 12/23 |
| SCR_LIST | [screens/SCR_LIST.md](./screens/SCR_LIST.md) | 캐릭터 목록 화면 | 확정 | 12/23 |
| SCR_DETAIL | [screens/SCR_DETAIL.md](./screens/SCR_DETAIL.md) | 캐릭터 상세 화면 | 확정 | 12/23 |
| DOC_04 | [04-data-spec.md](./04-data-spec.md) | 캐릭터, agent.md, 말풍선, 주사위 데이터 | 검토 중 | 12/23 (12/28 고침) |
| DOC_05 | [05-design-system.md](./05-design-system.md) | 컬러, 글자, 간격, 컴포넌트 | 검토 중 | 12/23~24 (12/28 고침) |
| DOC_06 | [06-data-prompts.md](./06-data-prompts.md) | 성격·대사, 호칭, 이름, agent.md 생성 프롬프트 | 검토 중 | 12/22 |
| DOC_07 | [07-agent-references.md](./07-agent-references.md) | 참고할 agent.md (예전 캐릭터 기준) | 검토 중 | 12/22 |
| - | [md/](./md/) | 캐릭터 7명의 agent.md와 화면에 넣을 글 | 검토 중 | 12/23 |
| - | [archive/](./archive/) | 주사위 중심이던 예전 문서 | 보관 | - |

상태는 `작성 전` → `검토 중` → `확정` 순서다. **확정**된 문서만 구현 기준으로 쓴다.

## 규칙 3가지

1. **문서끼리는 ID로 가리킨다.** 한글 제목으로 가리키지 않는다.
2. **문서마다 상태와 개정 표를 둔다.** 고치면 버전을 올리고 개정 표에 한 줄 쓴다.
3. **`미정`이 있으면 구현하지 않고 먼저 묻는다.** (팀 디스코드 또는 기획 담당에게)

## ID 규칙

| 종류 | 형식 | 예 |
| --- | --- | --- |
| 문서 | `DOC_{번호}` | `DOC_03` |
| 요구사항 | `REQ_{영역}_{번호}` | `REQ_DETAIL_02` |
| 화면 | `SCR_{이름}` | `SCR_DETAIL` |
| 컴포넌트 | `C_{번호}` | `C_07` |

- 영역: `COMMON` `MAIN` `LIST` `DETAIL` `DATA`
- 번호는 두 자리(`01`)로 쓰고, 지운 번호는 다시 쓰지 않는다.

## 문서 밖에 두는 것

| 무엇 | 어디 |
| --- | --- |
| WBS, 일정 | [WBS](https://claude.ai/artifact/FWGv3UUDyhwWNKerkh8JQC) |
| 와이어프레임 원본 | [디자인 캔버스](https://claude.ai/artifact/TYSeEdyWhc54gzMFSzcF4v) "와이어프레임 수정안" 페이지의 "와이어프레임 확정본 (12/23)" 구역 (다른 구역과 페이지는 예전 안이거나 디자인 시안) |
| 깃허브 규칙 | 팀 노션 (코드 규칙은 [code-convention.md](./code-convention.md)) |
