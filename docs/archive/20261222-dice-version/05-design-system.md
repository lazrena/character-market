# 디자인 시스템

| 항목 | 내용 |
| --- | --- |
| 산출물 ID | DOC_05 |
| 범위 | 색, 글자, 간격, 모서리 값(토큰)과 재사용 컴포넌트 목록 |
| 범위 밖 | 화면 배치 (SCR_*) |
| 상태 | 작성 전 |
| 버전 | 0.1 |
| 작성 | 박태희, 유휘경 |

## 규칙

- 코드에는 **토큰 이름만** 쓴다. 새 색 값(hex)을 직접 넣지 않는다.
- 공통 값은 `src/index.css`의 `:root` 변수로 둔다. ({{Tailwind를 쓸지 미정: 유휘경 확인}})
- 여기 없는 값이 필요하면 먼저 이 문서에 추가하고 쓴다.

## 1. 컬러

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `--color-ink` | `#212121` | 기본 글자, 검정 버튼 |
| `--color-muted` | `#5c5c5c` | 보조 글자 |
| `--color-line` | `#c4c4c4` | 테두리 |
| `--color-surface` | `#f5f5f5` | 회색 바탕 |
| `--color-card-gold` | `#c9b98a` | 몬스터 카드 테두리 |
| `--color-card-cream` | `#f3eee0` | 몬스터 카드 바탕 |
| `--color-code-bg` | `#212121` | agent.md 파일 창 |
| `--color-accent` | {{미정: 브랜드 정한 뒤}} | 강조 |

## 2. 글자

| 토큰 | 크기 / 굵기 | 쓰는 곳 |
| --- | --- | --- |
| `--font-display` | 48px / 700 | 메인 첫 화면 제목 |
| `--font-h1` | 30px / 700 | 페이지 제목 |
| `--font-h2` | 22px / 700 | 구역 제목 |
| `--font-body` | 14px / 400 | 본문 |
| `--font-caption` | 12px / 400 | 설명, 주석 |
| `--font-code` | 13px (11~20 조절) | 파일 창 |

글꼴: Noto Sans KR / 코드: Menlo, Consolas

## 3. 간격·모서리

| 토큰 | 값 |
| --- | --- |
| `--space-1` ~ `--space-6` | 4, 8, 12, 16, 24, 48px |
| `--radius-pill` | 40px (버튼, 칩) |
| `--radius-card` | 8px |
| `--width-page` | 최대 1120px |

## 4. 재사용 컴포넌트

| ID | 이름 | 파일 | 쓰는 화면 | 상태 | 담당 |
| --- | --- | --- | --- | --- | --- |
| C_01 | Header | `header.jsx` | 전체 | 기본 / 메뉴 열림 | {{유휘경}} |
| C_02 | Breadcrumb | `breadcrumb.jsx` | 목록, 상세 | - | |
| C_03 | Footer | `footer.jsx` | 전체 | - | |
| C_04 | CharacterCard | `character-card.jsx` | 메인, 목록 | 기본 / hover / Soon | |
| C_05 | MonsterCard | `monster-card.jsx` | 상세 | 기본 / 굴린 뒤 / S급·SS급 | |
| C_06 | Chip | `chip.jsx` | 여러 곳 | 기본 / 선택됨 | |
| C_07 | Dice | `dice.jsx` | 상세 | ? / 굴리는 중 / 결과 | |
| C_08 | Button | `button.jsx` | 여러 곳 | 검정 / 외곽선 / 아이콘 | |
| C_09 | AgentFileViewer | `agent-file-viewer.jsx` | 상세 | 나란히 / 한 언어 | |
| C_10 | CopyBar | `copy-bar.jsx` | 상세 | 기본 / 복사됨 | |
| C_11 | HeroSlider | `hero-slider.jsx` | 메인 | 1장 / 2장 | |

## 개정

| 버전 | 날짜 | 바뀐 곳 | 이유 |
| --- | --- | --- | --- |
| 0.1 | 2026-12-21 | 없음 | 초안 |
