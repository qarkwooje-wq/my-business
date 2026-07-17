// =============================================================================
// Site Content — 다시필름(가제) AI 과거·현재·미래 스냅 리서치 프로젝트
// docs/planning.md 기획안을 기준으로 작성. 퀴즈("나의 세 장면")는 별도 라우트로
// 붙일 예정이라 이 랜딩페이지 콘텐츠에서는 제외했다.
// =============================================================================

export const siteConfig = {
  name: "Door",
  tagline: "오늘의 나를 찍고, 지나온 나와 앞으로의 나를 한 장면으로 연결합니다",
  description:
    "Door는 오늘의 모습을 실제 스냅으로 기록하고, 과거와 미래를 AI 이미지로 함께 그려보는 거리 스냅 프로젝트입니다.",
  url: "https://example.com",
};

export const stageNotice = "거리의 순간을 기록하다";

export const navLinks = [
  { label: "프로젝트 소개", href: "#about" },
  { label: "과거·현재·미래", href: "#snap" },
  { label: "진행 과정", href: "#process" },
  { label: "참여 안내", href: "#reward" },
  { label: "FAQ", href: "#faq" },
];

export const heroData = {
  badge: stageNotice,
  title: "오늘의 나를 찍고,\n지나온 나와 앞으로의 나를\n한 장면으로 연결합니다",
  subtitle: "Door · 거리 스냅 프로젝트",
  body: "거리에서 만난 오늘의 표정을 실제 스냅으로 남기고, 짧은 대화로 당신이 다시 보고 싶은 과거와 만나고 싶은 미래를 함께 그려봅니다.",
  primaryCta: { label: "프로젝트 알아보기", href: "#about" },
};

export const introData = {
  eyebrow: "About",
  title: "당신의 이야기를 기록하다",
  body: "Door는 거리에서 만난 낯선 사람의 오늘을 포착하고, 과거와 미래를 함께 상상해보는 프로젝트입니다. 실제 사진과 AI를 통해 한 순간의 표정 속에 담긴 시간을 연결합니다.",
  points: [
    "거리의 순간을 스냅으로 남기다",
    "과거와 미래를 AI로 함께 그려보다",
    "당신의 이야기를 나누다",
  ],
};

export const snapCards = [
  {
    key: "present",
    label: "현재",
    title: "오늘의 나",
    body: "실제 거리 스냅으로 지금 이 순간의 표정과 분위기를 그대로 기록합니다.",
    note: "유일하게 실제로 촬영하는 장면이에요",
  },
  {
    key: "past",
    label: "과거",
    title: "다시 보고 싶은 장면",
    body: "사진으로 남기지 못한 과거를, 기억과 참고자료를 바탕으로 재구성합니다.",
    note: "재구성 · 대화를 통해 함께 그려가는 과정",
  },
  {
    key: "future",
    label: "미래",
    title: "만나고 싶은 모습",
    body: "원하는 직업·생활·공간·관계를 바탕으로 미래의 나를 시각화합니다.",
    note: "미래 예측이 아닌 목표의 시각화입니다",
  },
];

export const resultsExampleData = {
  eyebrow: "결과물",
  title: "결과물, 지금 준비하고 있어요",
  body: "아직 공개할 수 있는 완성 샘플이 많지 않습니다. 참여해주신 분들의 이야기를 바탕으로 예시를 차차 채워갈게요.",
  note: "이 자리는 실제 참여자 동의를 받은 사례로 순차 교체될 예정입니다",
};

export const processSteps = [
  { n: "01", label: "거리 스냅 촬영", detail: "오늘의 모습을 실제 스냅으로 기록" },
  { n: "02", label: "AI 활용 방식 소개", detail: "프로젝트와 AI 사용 원칙을 안내" },
  { n: "03", label: "보정본 전달", detail: "스냅 보정본을 전달해요" },
];

export const processDurations = {
  onsite: "현장 참여 약 10~15분",
  interview: "후속 인터뷰 약 40~50분",
};

export const interviewData = {
  eyebrow: "User Interview",
  title: "당신의 이야기를 들려주세요",
  body: "무료로 진행되는 사용자 인터뷰입니다. 과거·미래 스냅에 대한 생각, AI 사진에 대한 기대와 우려를 편하게 나눠주시면 됩니다.",
  note: "",
};

export const rewardData = {
  eyebrow: "참여 리워드",
  title: "참여해주신 분들께",
  body: "현장에서 촬영한 스냅 보정본 2~3장을 전달해 드립니다.",
  note: "AI 이미지가 기본 리워드에 포함되는지는 아직 확정되지 않았습니다. 안내드릴 수 있는 부분은 신청 이후 별도로 말씀드릴게요.",
};

export const teamData = {
  eyebrow: "Team",
  title: "누가 진행하나요",
  body: "운영 팀의 공식 명칭은 아직 확정 전입니다. 사진과 AI 기술을 함께 다루는 신생 팀이 진행하고 있어요. 수집된 정보는 서비스 개선 목적으로만 사용되며, 자세한 내용은 아래 개인정보 안내에서 확인하실 수 있습니다.",
  contactEmail: "hello@dasifilm.example",
};

export const privacyData = {
  eyebrow: "Privacy & AI",
  title: "개인정보와 AI, 이렇게 다룹니다",
  items: [
    {
      label: "수집 최소화",
      body: "신청서에는 이름(또는 활동명), 연령대, 연락 방법 등 꼭 필요한 정보만 받습니다. 정확한 주소, 주민등록번호 같은 정보는 수집하지 않아요.",
    },
    {
      label: "동의는 각각 따로",
      body: "촬영·개인정보 수집, AI 이미지 처리, 외부 공개, 후속 연락 동의는 모두 별도로 받습니다. 선택 항목은 기본적으로 체크되어 있지 않아요.",
    },
    {
      label: "AI는 표현 도구입니다",
      body: "AI는 참여자를 판단하거나 분석하는 기술이 아니라, 직접 말씀해주신 장면을 이미지로 표현하는 제작 도구로만 사용됩니다.",
    },
  ],
  cta: { label: "개인정보처리방침 전체 보기", href: "#" },
};

export const faqData = [
  { q: "이거 정식 서비스인가요?", a: "아니요, 지금은 사용자 리서치 단계입니다. 완성된 상품을 판매하지 않아요." },
  { q: "반드시 사진을 사야 하나요?", a: "아니요, 구매 의무는 없습니다. 인터뷰 참여만으로 충분해요." },
  { q: "퀴즈 결과가 제 성격을 말해주나요?", a: "아니요, 성격이나 미래를 진단하지 않습니다. 대화를 시작하기 위한 도구일 뿐이에요." },
  { q: "중간에 그만둘 수 있나요?", a: "네, 언제든 가능합니다. 답하기 어려운 질문은 건너뛰셔도 돼요." },
  { q: "사진은 어디에 쓰이나요?", a: "별도로 동의하신 범위 안에서만 사용됩니다. 동의 없이 외부에 공개되지 않아요." },
];

export const finalCtaData = {
  title: "아직 만들어가는 중인 이야기에,\n함께해 주시겠어요?",
  cta: { label: "인터뷰 신청하기", href: "#apply" },
};

export const instagramData = {
  title: "진행 과정을 더 보고 싶다면",
  body: "촬영 현장과 프로젝트 소식을 인스타그램에서 나눠요.",
  handle: "@dasifilm.project",
  url: "https://instagram.com",
};

export const footerData = {
  orgName: "Door · 운영 주체 확정 전",
  contactEmail: "hello@dasifilm.example",
  region: "서울 기반 · 활동 지역 상담 후 안내",
  links: [
    { label: "개인정보처리방침", href: "#" },
    { label: "인스타그램", href: instagramData.url },
  ],
  notify: {
    title: "정식 출시 소식을 가장 먼저 받아보시겠어요?",
    placeholder: "이메일 주소",
    cta: "알림 받기",
  },
};
