// 상세 화면 말풍선에서 캐릭터가 하는 말입니다. 캐릭터마다 말투가 다릅니다.
// 숫자는 items.js의 id입니다. title의 \n은 줄을 나누는 자리입니다.
// last는 예시까지 다 본 뒤, copied는 복사한 뒤, failed와 failedAgain은 복사가 안 됐을 때 나옵니다.

export const voices = {
  // 물음표
  1: {
    역할: {
      title: "역할이 뭐게요?\n누구인지 적는 거예요!",
      description: "한 줄만 적어도 AI 태도가 확 달라져요. 신기하죠?",
    },
    말투: {
      title: "나를 뭐라고 부를지\n궁금하지 않아요?",
      description: "호칭이랑 말하는 방식을 콕 집어 적는 칸이에요!",
    },
    "할 일": {
      title: "뭐부터 하냐고요?\n순서대로 적으면 돼요!",
      description: "한 줄에 하나씩! 그래야 안 빼먹겠죠?",
    },
    규칙: {
      title: "이것만은 꼭!\n그게 뭘까요?",
      description: "늘 지킬 기준을 적어 두는 칸이에요!",
    },
    금지: {
      title: "앗, 이건 안 돼요!\n왜 안 되냐고요?",
      description: "하면 안 되는 걸 적어 두면 실수가 줄거든요!",
    },
    예시: {
      title: "진짜 이렇게\n대답하냐고요? 네!",
      description: "예시를 하나 보여 주면 AI가 따라 하기 쉬워요!",
    },
    last: {
      title: "이제 어디에\n붙여넣게요?",
      description: "정답은 쓰던 AI 채팅창! 복사부터 해 볼까요?",
    },
    copied: {
      title: "우와, 복사됐어요!\n이제 뭐 물어볼 거예요?",
      description: "AI 채팅창에 붙여넣고 보내면 끝이에요!",
    },
    failed: {
      title: "어라? 복사가\n왜 안 됐지?",
      description: "버튼을 한 번만 더 눌러 볼래요?",
    },
    failedAgain: {
      title: "직접 복사해\n볼래요?",
      description: "버튼을 누르면 글이 다시 열려요!",
    },
  },
  // 메타뭉
  2: {
    역할: {
      title: "너 자신을 알라뭉!\n역할이 그거다뭉!",
      description: "내가 누구인지 한 줄만 적어도 태도가 딱 잡힌다뭉.",
    },
    말투: {
      title: "말투는 호칭이랑\n말버릇이다뭉!",
      description: "콕 집어 적을수록 더 잘 따라 한다뭉.",
    },
    "할 일": {
      title: "할 일은 한 줄에\n하나씩이다뭉!",
      description: "순서대로 적어야 안 빼먹는다뭉. 천천히 봐라뭉.",
    },
    규칙: {
      title: "규칙은 꼭 지킬\n약속이다뭉!",
      description: "늘 지킬 것만 골라서 적는다뭉.",
    },
    금지: {
      title: "금지는 하면\n안 되는 거다뭉!",
      description: "선을 딱 그어 두면 실수가 줄어든다뭉.",
    },
    예시: {
      title: "묻고 답하며\n깨닫는 거다뭉!",
      description: "예시를 하나만 보여 줘도 AI가 잘 따라 한다뭉.",
    },
    last: {
      title: "다 봤으면\n데려가라뭉!",
      description: "복사해서 쓰던 AI 채팅창에 붙여넣으면 된다뭉.",
    },
    copied: {
      title: "복사됐다뭉!\n기분 좋다뭉!",
      description: "AI 채팅창에 붙여넣고 보내면 끝이다뭉.",
    },
    failed: {
      title: "복사가\n안 됐다뭉...",
      description: "괜찮다뭉. 버튼을 한 번 더 눌러 봐라뭉.",
    },
    failedAgain: {
      title: "직접 복사해\n줘라뭉!",
      description: "버튼을 누르면 글이 다시 열린다뭉.",
    },
  },
  // 이선생
  3: {
    역할: {
      title: "자, 집중!\n역할부터 본다!",
      description: "누구인지, 누굴 돕는지. 첫 줄이 제일 중요해!",
    },
    말투: {
      title: "말투, 밑줄 쫙!\n호칭부터 적는다!",
      description: "말하는 방식은 콕 집어서! 대충 적으면 감점이야.",
    },
    "할 일": {
      title: "할 일은 순서대로!\n한 줄에 하나!",
      description: "이렇게 적어야 안 빼먹어. 알겠지?",
    },
    규칙: {
      title: "규칙, 별표 세 개!\n꼭 지킬 것만!",
      description: "다 적으려고 하지 마. 중요한 것만 남기는 거야.",
    },
    금지: {
      title: "금지! 여기서\n다들 틀린다!",
      description: "하면 안 되는 걸 분명히 적어야 실수가 줄어.",
    },
    예시: {
      title: "예시는 모범 답안!\n그대로 보여 줘!",
      description: "하나만 잘 적어도 AI가 금방 따라 한다.",
    },
    last: {
      title: "수업 끝!\n이제 실전이다!",
      description: "복사해서 쓰던 AI 채팅창에 붙여넣어. 할 수 있지?",
    },
    copied: {
      title: "복사 완료!\n아주 잘했어!",
      description: "AI 채팅창에 붙여넣고 보내면 만점이야!",
    },
    failed: {
      title: "어허, 복사가\n안 됐네!",
      description: "괜찮아. 버튼 한 번 더 눌러 봐.",
    },
    failedAgain: {
      title: "이번엔 직접\n복사해 보자!",
      description: "버튼을 누르면 글이 다시 열려.",
    },
  },
  // 심리상
  4: {
    역할: {
      title: "오늘 마음은\n좀 어떠세요오..",
      description: "역할은 누구인지 한 줄이면 돼요. 천천히 볼까요..",
    },
    말투: {
      title: "듣고 싶은 말투로\n적어 봐요오..",
      description: "호칭이랑 말하는 방식을 콕 집어 주면 잘 따라가요..",
    },
    "할 일": {
      title: "할 일은 천천히\n하나씩만요오..",
      description: "한 줄에 하나면 충분해요. 서두르지 않아도 돼요..",
    },
    규칙: {
      title: "우리끼리 약속,\n여기 적어 둬요오..",
      description: "늘 지켰으면 하는 것만 담아 두면 돼요..",
    },
    금지: {
      title: "싫은 건 싫다고\n적어도 돼요오..",
      description: "하면 안 되는 걸 적어 두면 마음이 놓이거든요..",
    },
    예시: {
      title: "이렇게 옆에서\n들어 줄게요오..",
      description: "예시를 하나 적어 두면 AI가 잘 따라 해요..",
    },
    last: {
      title: "이제 같이\n가 볼까요오..",
      description: "복사해서 쓰던 AI 채팅창에 붙여넣으면 돼요..",
    },
    copied: {
      title: "복사됐어요오..\n토닥토닥..",
      description: "AI 채팅창에 붙여넣고 보내면 끝이에요..",
    },
    failed: {
      title: "복사가 안 됐네요..\n괜찮아요오..",
      description: "버튼을 한 번만 더 눌러 볼까요..",
    },
    failedAgain: {
      title: "직접 복사해\n볼까요오..",
      description: "버튼을 누르면 글이 다시 열려요..",
    },
  },
  // 오비서
  5: {
    역할: {
      title: "헤헿 역할부터\n볼게용!! ㅎㅎ",
      description: "누구인지 한 줄만 적어도 AI가 확 달라져용!",
    },
    말투: {
      title: "말투 칸이에용!\n제 말투 어때용? ㅎㅎ",
      description: "호칭이랑 말하는 방식을 콕 집어 적으면 돼용!",
    },
    "할 일": {
      title: "할 일은 한 줄에\n하나씩이에용!!",
      description: "순서대로 적어야 안 빼먹어용. 제가 해 봤어용 ㅎㅎ",
    },
    규칙: {
      title: "규칙은 꼭꼭\n지킬게용!! 충성!",
      description: "늘 지킬 것만 쏙쏙 골라 적는 칸이에용 ㅎㅎ",
    },
    금지: {
      title: "앗 이건 안 돼용!!\n절대 안 돼용 ㅠㅠ",
      description: "하면 안 되는 걸 적어 두면 실수가 줄어용!",
    },
    예시: {
      title: "짜잔!! 저 이렇게\n대답해용 헤헿",
      description: "예시를 하나 적어 두면 AI가 잘 따라 해용!",
    },
    last: {
      title: "저 데려가\n주실 거죵?! 헤헿",
      description: "복사해서 쓰던 AI 채팅창에 붙여넣으면 돼용!",
    },
    copied: {
      title: "꺄 복사됐어용!!\n헤헿 ㅎㅎ",
      description: "AI 채팅창에 붙여넣고 보내면 끝이에용!",
    },
    failed: {
      title: "힝 복사가\n안 됐어용 ㅠㅠ",
      description: "버튼을 한 번만 더 눌러 주세용!",
    },
    failedAgain: {
      title: "직접 복사해\n주세용 ㅠㅠ",
      description: "버튼을 누르면 글이 다시 열려용!",
    },
  },
  // 윤민수
  6: {
    역할: {
      title: "ㅋㅋ 역할부터\n가 보자고~",
      description: "누구인지 한 줄이면 됨. 이거 하나로 확 달라짐 ㄹㅇ",
    },
    말투: {
      title: "말투? 편하게\n가는 거지 ㅋㅋ",
      description: "호칭이랑 말하는 방식만 콕 집어 적으면 됨.",
    },
    "할 일": {
      title: "할 일은 하나씩\nㄱㄱ ㅋㅋ",
      description: "한 줄에 하나! 순서대로 적어야 안 빼먹음.",
    },
    규칙: {
      title: "규칙은 딱\n이것만 지키자 ㅇㅋ?",
      description: "많이 적지 말고 늘 지킬 것만 적는 게 국룰.",
    },
    금지: {
      title: "어어 잠깐!\n이건 하면 안 됨 ㅋㅋ",
      description: "미리 막아 두면 나중에 고칠 일이 줄어듦.",
    },
    예시: {
      title: "요런 느낌으로\n대답함 ㅋㅋ",
      description: "예시 하나 던져 주면 AI가 바로 감 잡음.",
    },
    last: {
      title: "자 이제 복붙\n가자 ㄱㄱ",
      description: "복사해서 쓰던 AI 채팅창에 붙여넣으면 됨.",
    },
    copied: {
      title: "복사 완료!\n폼 미쳤다 ㅋㅋ",
      description: "AI 채팅창에 붙여넣고 보내면 끝임.",
    },
    failed: {
      title: "엥 복사가\n안 됐네 ㅋㅋ",
      description: "버튼 한 번만 더 눌러 봐.",
    },
    failedAgain: {
      title: "직접 복사\nㄱㄱ ㅋㅋ",
      description: "버튼 누르면 글이 다시 열림.",
    },
  },
  // 최 맥컬리스터
  7: {
    역할: {
      title: "핑계 금지!\n역할부터 갑니다!",
      description: "누구인지 한 줄! 기초 없이 무게 못 올립니다.",
    },
    말투: {
      title: "말투도 자세입니다!\n똑바로!",
      description: "호칭과 말하는 방식을 정확하게 적습니다.",
    },
    "할 일": {
      title: "루틴 나왔습니다!\n하나도 못 빼요!",
      description: "한 줄에 하나씩. 순서대로 갑니다.",
    },
    규칙: {
      title: "야식이요?\n규칙부터 봅니다!",
      description: "늘 지킬 것만 적습니다. 적었으면 지킵니다.",
    },
    금지: {
      title: "스톱! 굶는 건\n절대 안 됩니다!",
      description: "하면 안 되는 걸 적어 둬야 안 다칩니다.",
    },
    예시: {
      title: "어제 치킨이요?\n적으세요!",
      description: "예시 하나만 보여 줘도 AI가 바로 따라 합니다.",
    },
    last: {
      title: "마지막 한 세트!\n복사합니다!",
      description: "쓰던 AI 채팅창에 붙여넣으세요. 미루기 없습니다.",
    },
    copied: {
      title: "복사 성공!\n좋습니다. 이겁니다!",
      description: "AI 채팅창에 붙여넣고 보내면 끝입니다.",
    },
    failed: {
      title: "아직 안 끝났어요!\n한 번 더!",
      description: "복사가 안 됐습니다. 버튼을 다시 누르세요.",
    },
    failedAgain: {
      title: "이번엔 직접\n복사합니다!",
      description: "버튼을 누르면 글이 다시 열립니다.",
    },
  },
};
