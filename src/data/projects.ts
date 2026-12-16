export const profile = {
  github: "https://github.com/chaemin58",
  tistory: "https://chxmnxx.tistory.com/",
  email: "sulv0309@gmail.com",
};

export const skills = [
  ["Web", "JavaScript, TypeScript, React, Next.js"],
  ["Mobile", "Dart, Flutter"],
  ["Styling", "CSS, Tailwind CSS"],
  ["Collaboration", "Git, GitHub, Figma"],
];

export const activities = [
  ["2026.09 – 현재", "UMC 11기", "모바일 스터디 리더"],
  ["2025.12 – 2026.06", "코드잇 스프린트 23기", "프론트엔드 과정 수료"],
  ["2022.03 – 현재", "가천대학교", "영미영문학 전공 · 컴퓨터공학 복수전공"],
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  role: string;
  status: string;
  stack: string[];
  demo: string;
  repo: string;
  commit: string;
  cover: { src: string; alt: string; width: number; height: number };
  overview: string;
  contributions: [string, string][];
  decision: [string, string];
  challenge: { title: string; steps: [string, string][] };
  flow: string[];
  architecture: string;
  retrospective: string;
};

export const projects: Project[] = [
  {
    slug: "taskify",
    title: "Taskify",
    summary: "팀의 할 일과 진행 상황을 한눈에 보는 칸반 보드",
    period: "2026.04 – 2026.10",
    role: "프론트엔드 · 5인 팀 → 개인 개선",
    status: "배포 완료",
    stack: ["Next.js", "TypeScript", "TanStack Query"],
    demo: "https://taskify-workin-taskify.vercel.app/",
    repo: "https://github.com/chaemin58/taskify",
    commit: "https://github.com/chaemin58/taskify/commit/bb44aee916c3107a12bfac6b71c30a3ffba24f42",
    cover: {
      src: "/images/board.webp",
      width: 3840, height: 2160,
      alt: "Taskify의 포트폴리오 보드에서 할 일, 진행 중, 완료 컬럼으로 나눈 업무 카드",
    },
    overview: "여러 사람이 함께 일할 때는 누가 어떤 일을 맡았고 어디까지 진행했는지 파악하기 어렵습니다. Taskify에서는 담당자와 마감일을 카드에 적고, 진행 단계에 따라 카드를 옮깁니다. 관련 논의도 카드 안에서 이어갈 수 있습니다.",
    contributions: [
      ["팀 개발 · 2026.04 – 05", "대시보드 생성과 초대 수락·거절, 컬럼 추가와 수정 모달을 구현했습니다. 다른 보드로 전환하는 동안에는 스켈레톤 UI로 로딩 상태를 표시했습니다."],
      ["개인 개선 · 2026.06 – 10", "팀 프로젝트가 끝난 뒤 코드를 이어받아 대시보드의 초기 렌더링과 카드 조회 방식을 바꾸고, 멤버 목록이 불필요하게 갱신되는 문제를 줄였습니다. 개선 버전을 Vercel에 배포했습니다."],
    ],
    decision: ["첫 화면은 서버에서, 상호작용은 브라우저에서",
      "기존에는 브라우저가 데이터를 받아야 보드가 보였습니다. 대시보드 페이지를 Server Component로 전환해 초기 데이터를 HTML과 함께 보내고, 사용자 입력이 필요한 부분만 Client Component로 분리했습니다. 서버와 클라이언트가 맡을 일을 구분해야 하는 대신 브라우저에서 실행할 코드가 줄었습니다."],
    challenge: {
      title: "컬럼이 늘어나면 왜 마지막 카드가 늦게 보일까?",
      steps: [
        ["문제", "보드의 컬럼이 많아질수록 뒤쪽 카드 목록이 늦게 나타났습니다."],
        ["원인", "각 컬럼은 독립적으로 조회할 수 있지만, 기존 구현에서는 카드 조회에 사용한 Server Actions가 순서대로 처리됐습니다."],
        ["해결", "카드 목록 조회를 /api/cards Route Handler로 옮겼습니다. 각 컬럼은 자신의 ID로 목록을 요청하고 데이터 변경은 Server Actions가 담당하도록 분리했습니다."],
        ["결과", "여러 컬럼이 동시에 카드 목록을 요청할 수 있어 앞선 조회가 끝나기를 기다릴 필요가 없어졌습니다."],
      ],
    },
    flow: ["Column", "TanStack Query", "/api/cards", "Cards API"],
    architecture: "컬럼별 쿼리 키로 카드 목록을 구분하고 변경이 발생하면 관련 캐시를 무효화합니다. 멤버 목록은 5초마다 갱신하던 주기를 1분으로 늘렸습니다. 백그라운드 탭에서는 갱신을 멈추고 탭으로 돌아올 때 다시 확인합니다.",
    retrospective: "같은 데이터라도 언제 필요한지에 따라 조회 방식이 달라졌습니다. 카드는 각 컬럼이 바로 요청하고, 멤버 목록은 사용자가 보드를 보고 있을 때만 주기적으로 확인합니다.",
  },
  {
    slug: "dayhop",
    title: "DayHOP",
    summary: "관심사에 맞는 지역 체험을 찾고 예약하는 플랫폼",
    period: "2026.05.26 – 2026.06.24",
    role: "프론트엔드 · 5인 팀",
    status: "배포 완료",
    stack: ["Next.js", "TypeScript", "Zustand", "Axios"],
    demo: "https://dayhop-amber.vercel.app/",
    repo: "https://github.com/dayhop/dayhop",
    commit: "https://github.com/dayhop/dayhop/commit/a8bc289e9ed588e5902977d51efb7a6e4f093cdb",
    cover: {
      src: "/images/dayhop.webp",
      width: 2310, height: 1820,
      alt: "DayHOP 메인 화면의 열기구 체험 배너, 검색창과 인기 체험 목록",
    },
    overview: "여러 체험을 둘러보다 보면 마음에 들었던 체험의 이름을 잊기 쉽습니다. DayHOP은 최근에 본 체험으로 돌아가는 길과 관심사에 맞는 새 체험을 발견하는 길을 함께 제공합니다. 원하는 체험을 찾으면 일정을 선택하고 예약을 관리할 수 있습니다.",
    contributions: [
      ["인증과 탐색", "로그인·회원가입 페이지와 소셜 로그인, 인증 상태 관리를 맡았습니다. 메인 화면의 맞춤 추천 영역과 최근에 본 체험을 다시 여는 플로팅 버튼도 만들었습니다."],
      ["게스트와 호스트", "게스트의 예약 내역 페이지에 무한 스크롤과 예약 취소 확인 모달, 내역이 없는 경우의 안내를 구현했습니다. 호스트가 체험을 등록하고 수정하는 화면도 담당했습니다."],
    ],
    decision: ["한 번의 조회 기록을 두 가지 방식으로 활용하기",
      "카테고리별 조회 횟수와 살펴본 체험 ID를 localStorage에 구분해 저장했습니다. 횟수는 관심사를 찾는 데 쓰고, ID는 이미 본 항목을 추천에서 거르는 데 씁니다. 별도 서버 저장 없이 같은 브라우저에서 기록을 이어갈 수 있지만 다른 기기와 자동으로 동기화되지는 않습니다."],
    challenge: {
      title: "취향에 맞는 체험을 이미 많이 봤다면?",
      steps: [
        ["문제", "특정 카테고리를 자주 볼수록 추천 영역에 보여줄 체험이 부족해졌습니다."],
        ["원인", "이미 본 항목을 제외한 뒤 남은 후보가 하나도 없을 때만 다시 채웠습니다. 이때 조회 기록 전체를 지우면 선호 카테고리 정보까지 사라졌습니다."],
        ["해결", "후보가 4개 미만이면 본 체험의 ID 목록만 비우고, 같은 카테고리의 응답에서 최대 4개를 다시 선택하도록 바꿨습니다."],
        ["결과", "후보가 적어도 관심사 정보는 그대로 남습니다. 이 경우 이전에 본 항목이 다시 추천될 수 있습니다."],
      ],
    },
    flow: ["localStorage", "Userfit", "getActivities", "Activity cards"],
    architecture: "Userfit은 가장 많이 조회한 카테고리를 골라 체험 API에 최대 10개를 요청합니다. 조회한 ID를 Set에 담아 결과를 걸러낸 뒤 React 상태에 저장하고, 공통 카드 목록 컴포넌트가 화면에 표시합니다.",
    retrospective: "최근에 본 체험을 찾는 사람에게는 익숙한 목록이, 새 체험을 찾는 사람에게는 중복을 줄인 목록이 필요합니다. 이 차이에 맞춰 두 기능의 표시 기준과 기록을 초기화하는 범위를 나눴습니다.",
  },
];
