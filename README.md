# 페르소나 캐릭터 마켓

같은 고민에 대한 답변을 읽고 원하는 AI 캐릭터의 말투를 고르는 정적 카탈로그입니다.

[주제기획 원본](./주제기획_템플릿.md) · [스타터 키트](./docs/starter-kit.md)

## 개발 환경

Next.js 15 App Router, TypeScript, Tailwind CSS 4를 사용합니다. Node.js 24를 기준으로 합니다.
최초 설치 담당자는 npm install 후 package-lock.json을 함께 커밋합니다. 이후 팀원은 npm ci로 설치합니다.

- `npm run dev`로 로컬 개발을 시작합니다.
- `npm test`로 데이터와 이미지 경로를 검사합니다. 패키지 설치 전에도 실행 가능합니다.
- `npm run build`로 정적 사이트를 out 폴더에 생성합니다.

## 화면과 담당 파일

| 경로 | 파일 | 확인 기준 |
| --- | --- | --- |
| / | src/app/page.tsx | 소개에서 목록으로 이동합니다. |
| /characters/ | src/app/characters/page.tsx | 공통 질문과 같은 형태의 카드 6개 이상을 표시합니다. |
| /characters/[id]/ | src/app/characters/[id]/page.tsx | 이름, 분류, 말투, 소개, 대화 예시를 표시하고 목록으로 돌아갑니다. |

## 협업 기준

- 기획 담당은 원본 템플릿의 빈칸과 승인 여부를 관리합니다.
- 데이터 담당은 src/data/characters.json과 public/characters를 함께 수정합니다. id는 고유한 양의 정수로 유지합니다.
- UI 담당은 src/components/character-card.tsx와 src/app/globals.css를 관리합니다. shadcn/ui는 공통 UI가 확정되면 필요한 항목부터 추가합니다.
- 화면 담당은 src/app의 각 page.tsx와 공통 내비게이션 layout.tsx를 관리합니다.
- QA 담당은 카드별 상세 연결, 목록 복귀, 360px와 1280px에서 글자 잘림을 확인합니다.

기본 속성은 id, name, category, imageUrl, description입니다. 추가 속성 tone은 말투, reply는 공통 질문에 대한 답변입니다. 실제 대화, 로그인, 저장, 외부 API, 결제는 구현하지 않습니다. 캐릭터 문구와 SVG는 검토용 샘플입니다.
