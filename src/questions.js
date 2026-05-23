/**
 * CHICKODE 심리테스트 질문 데이터
 * 
 * 평가 차원:
 * - L vs R (Logic vs Result)
 * - P vs H (Planning vs Hands-on)
 * - S vs N (Specific vs Abstract)
 * - D vs M (Deep Learner vs Maker/Tool User)
 */

export const questions = [
  {
    id: 1,
    text: "Q1. 새로운 앱이나 사이트를 처음 열었을 때 당신은?",
    dimension: "LR",
    image: "/assets/chick_main.png", // 메인 커버 혹은 기본 질문 이미지 사용
    choices: [
      {
        type: "A",
        value: "L",
        text: "튜토리얼과 설정을 꼼꼼히 살피며 전체 구성을 파악한다.",
        subtext: "구조 파악",
        icon: "Layers",
      },
      {
        type: "B",
        value: "R",
        text: "일단 필요한 주요 기능부터 직접 눌러보며 빠르게 써본다.",
        subtext: "효율 우선",
        icon: "Play",
      },
    ],
  },
  {
    id: 2,
    text: "Q2. 협업 프로젝트를 시작할 때 당신의 선호 스타일은?",
    dimension: "PH",
    image: "/assets/chick_question_default.png",
    choices: [
      {
        type: "A",
        value: "P",
        text: "역할 분담과 마감일, 규칙을 철저히 계획하고 시작한다.",
        subtext: "계획 기반",
        icon: "ClipboardList",
      },
      {
        type: "B",
        value: "H",
        text: "일단 가볍게 시작하고, 진행하면서 유연하게 조율한다.",
        subtext: "실습 기반",
        icon: "Footprints",
      },
    ],
  },
  {
    id: 3,
    text: "Q3. 다른 사람의 기술 문서(Document)를 볼 때 선호하는 것은?",
    dimension: "SN",
    image: "/assets/chick_question_default.png",
    choices: [
      {
        type: "A",
        value: "S",
        text: "코드 한 줄 한 줄의 의미가 친절히 기술된 상세한 명세서",
        subtext: "명확한 가이드",
        icon: "ListOrdered",
      },
      {
        type: "B",
        value: "N",
        text: "핵심 구조와 아키텍처 다이어그램이 크게 그려진 요약 문서",
        subtext: "추상적 가이드",
        icon: "Sparkles",
      },
    ],
  },
  {
    id: 4,
    text: "Q4. 레고나 복잡한 이케아 가구를 조립해야 할 때 당신은?",
    dimension: "DM",
    image: "/assets/chick_question_default.png",
    choices: [
      {
        type: "A",
        value: "D",
        text: "설명서를 처음부터 끝까지 정독하며 조립법을 마스터한다.",
        subtext: "완전 학습형",
        icon: "BookOpen",
      },
      {
        type: "B",
        value: "M",
        text: "눈대중으로 맞춰 조립을 시작하고 막힐 때만 설명서를 본다.",
        subtext: "도구 활용형",
        icon: "Wrench",
      },
    ],
  },
  {
    id: 5,
    text: "Q5. 시험 공부나 자격증 대비를 시작할 때 당신의 방식은?",
    dimension: "PH",
    image: "/assets/chick_question_default.png",
    choices: [
      {
        type: "A",
        value: "P",
        text: "전체 범위를 나눠 주차별 일일 학습 계획표를 짜고 들어간다.",
        subtext: "계획 기반",
        icon: "CalendarRange",
      },
      {
        type: "B",
        value: "H",
        text: "일단 제일 만만해 보이는 기출문제부터 무작정 풀어본다.",
        subtext: "실습 기반",
        icon: "FileQuestion",
      },
    ],
  },
  {
    id: 6,
    text: "Q6. 수수께끼 문제를 풀 때 당신은?",
    dimension: "LR",
    image: "/assets/chick_q6.png",
    choices: [
      {
        type: "A",
        value: "L",
        text: "정답을 맞히는 것보다 그 과정의 트릭을 이해하는 게 더 재밌다.",
        subtext: "구조 파악",
        icon: "Settings",
      },
      {
        type: "B",
        value: "R",
        text: "어떻게든 정답만 빨리 맞히면 장땡이다.",
        subtext: "효율 우선",
        icon: "Zap",
      },
    ],
  },
  {
    id: 7,
    text: "Q7. 길을 가다 모르는 사람에게 길을 알려줄 때?",
    dimension: "SN",
    image: "/assets/chick_q7.png",
    choices: [
      {
        type: "A",
        value: "S",
        text: "'여기서 100m 직진 후 편의점에서 우회전하세요.'",
        subtext: "명확한 가이드",
        icon: "MapPin",
      },
      {
        type: "B",
        value: "N",
        text: "'저기 보이는 큰 건물 쪽으로 쭉 가시면 돼요.'",
        subtext: "추상적 가이드",
        icon: "Building",
      },
    ],
  },
  {
    id: 8,
    text: "Q8. 어려운 문제를 만났을 때 당신의 행동은?",
    dimension: "DM",
    image: "/assets/chick_q8.png",
    choices: [
      {
        type: "A",
        value: "D",
        text: "끝까지 혼자 힘으로 풀어야 직성이 풀린다.",
        subtext: "완전 학습형",
        icon: "Brain",
      },
      {
        type: "B",
        value: "M",
        text: "10분 고민해 보고 안 되면 바로 힌트를 찾는다.",
        subtext: "도구 활용형",
        icon: "Search",
      },
    ],
  },
  {
    id: 9,
    text: "Q9. 새로운 프로그래밍 개념을 공부할 때 더 끌리는 것은?",
    dimension: "DM",
    image: "/assets/chick_question_default.png",
    choices: [
      {
        type: "A",
        value: "D",
        text: "기초와 동작 원리를 깊고 넓게 다루는 긴 정규 서적/강의",
        subtext: "완전 학습형",
        icon: "GraduationCap",
      },
      {
        type: "B",
        value: "M",
        text: "10분 안에 바로 써먹는 꿀팁 위주의 실전 요약 영상/자료",
        subtext: "도구 활용형",
        icon: "Youtube",
      },
    ],
  },
  {
    id: 10,
    text: "Q10. 내일 당장 코딩 공부를 시작해야 한다면?",
    dimension: "PH",
    image: "/assets/chick_q10.png",
    choices: [
      {
        type: "A",
        value: "P",
        text: "무슨 언어부터 배울지 꼼꼼히 커리큘럼을 짠다.",
        subtext: "계획 기반",
        icon: "Calendar",
      },
      {
        type: "B",
        value: "H",
        text: "일단 무작정 'Hello World' 부터 출력해 본다.",
        subtext: "실습 기반",
        icon: "Laptop",
      },
    ],
  },
];
