import {
  SandboxTab,
  PricingPlan,
  QuizQuestion,
  PersonaResult,
  WorkPersona,
} from '../types';

export const SANDBOX_TABS: SandboxTab[] = [
  {
    id: 'notebooklm',
    label: '🎓 시험공부 & 논문 요약',
    category: 'NotebookLM Pro',
    iconName: 'BookOpen',
    modelId: 'gemini-4-carbon',
    userPrompt: '200페이지 분량의 딥러닝 개론 논문 PDF 3편을 비교 분석하고, 기말고사 족보 5문제와 팟캐스트 오디오 브리핑을 만들어줘.',
    aiResponseTitle: 'NotebookLM Pro 심층 지식 분석 완료',
    aiResponseContent: `• 핵심 개념 요약: 어텐션 메커니즘 vs 트랜스포머 아키텍처의 연산 복잡도 비교 (O(n²) 한계점 돌파 기법 포함)
• 족보 예상 문제 5선:
  1. Self-Attention의 행렬 곱연산 시 Scaling Factor(√d_k)가 필수적인 수학적 이유를 서술하시오.
  2. Multi-Head Attention이 단일 어텐션 대비 표현력 측면에서 가지는 차별점은?
• 🎧 오디오 개요(Audio Overview): 두 명의 AI 연구원 페르소나가 진행하는 14분짜리 한국어 해설 팟캐스트 트랙 생성 완료.`,
    tags: ['PDF 200페이지', '출처 각주 100% 매핑', '오디오 브리핑 생성'],
    actionLabel: '오디오 브리핑 미리듣기',
    previewType: 'notebook',
  },
  {
    id: 'gmail',
    label: '✉️ 지메일 답장 자동화',
    category: 'Workspace In-Line',
    iconName: 'Mail',
    modelId: 'gemini-4-hydrogen',
    userPrompt: '해외 글로벌 파트너사로부터 수신된 계약서 검토 요청 및 일정 조율 메일 타래 12건을 요약하고, 다음 주 화요일 미팅 제안 답장 초안을 작성해줘.',
    aiResponseTitle: 'Gmail 사이드패널 지능형 답장 제안',
    aiResponseContent: `[이메일 타래 핵심 요약]
- 발신: Sarah Jenkins (VP of Partnerships)
- 주요 안건: Q3 라이선스 계약서 4조 2항의 클라우드 서비스 가용성 SLA 기준(99.9% vs 99.95%) 이견 조정
- 액션 아이템: 양사 테크니컬 리드 동석 온라인 미팅 필요

[작성된 원클릭 발송 답장 초안]
"Dear Sarah, Thank you for the detailed feedback on Section 4.2. Our engineering team reviewed the SLA metrics and we are confident in aligning on 99.95% provided maintenance windows are scheduled bi-weekly. Let’s convene next Tuesday at 10:00 AM KST via Google Meet to finalize the addendum."`,
    tags: ['메일 타래 12건 압축', '원클릭 톤 조절', 'Google Meet 링크 자동 생성'],
    actionLabel: 'Gmail로 초안 삽입',
    previewType: 'gmail',
  },
  {
    id: 'coding',
    label: '💻 디버깅 & 코드 생성',
    category: 'Jules AI Agent & Colab',
    iconName: 'Code2',
    modelId: 'gemini-4-neon',
    userPrompt: 'FastAPI 백엔드에서 비동기 세션 누수로 인해 트래픽 급증 시 발생하는 504 게이트웨이 타임아웃 원인을 분석하고 리팩토링해줘.',
    aiResponseTitle: 'Jules 코딩 에이전트: 메모리 누수 지점 패치',
    aiResponseContent: `// 분석 결과: sqlalchemy.ext.asyncio 세션 풀이 컨텍스트 종료 시 반환되지 않고 누적됨.
// 적용된 해결 코드 diff:
- async def get_db_session():
-     session = AsyncSessionLocal()
-     return session
+ async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
+     async with AsyncSessionLocal() as session:
+         try:
+             yield session
+         finally:
+             await session.close()
✓ 벤치마크 테스트: 동시 접속 5,000 req/s 환경에서 메모리 사용량 68% 절감 확인.`,
    tags: ['Async 세션 누수 해결', '성능 벤치마크 리포트', 'Colab GPU 즉시 배포'],
    actionLabel: '리팩토링 패치 복사',
    previewType: 'code',
  },
  {
    id: 'visual',
    label: '🎨 멀티모달 & Veo 비디오',
    category: 'Imagen 3 & Veo 2',
    iconName: 'Sparkles',
    modelId: 'gemini-4-neon',
    userPrompt: '차세대 스마트 모빌리티 콕핏 디자인을 네온 사이버펑크 톤 대신 세련된 스칸디나비안 미니멀리즘 우드 & 글래스 인터페이스로 4K 렌더링하고 짧은 비디오 클립을 만들어줘.',
    aiResponseTitle: '멀티모달 시각 엔진 생성 완료',
    aiResponseContent: `• 해상도: 3840 x 2160 UHD (Imagen 3 Photorealistic Engine)
• 조명 설계: 북유럽 황혼의 자연광이 곡면형 유기발광 디스플레이에 부드럽게 반사되는 라이팅 연출
• 텍스처: 오크 원목 대시보드와 무광 브러시드 알루미늄 다이얼의 정밀한 촉감 렌더링
• Veo 2 비디오: 운전자가 탑승하며 앰비언트 라이트가 점진적으로 켜지는 6초 시네마틱 샷 생성 완료`,
    tags: ['4K UHD 렌더링', 'Veo 2 모션 비디오', 'Slides 발표자료 즉시 삽입'],
    actionLabel: '고해상도 렌더링 내보내기',
    previewType: 'visual',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Gemini Free',
    tagline: '누구나 부담 없이 시작하는 기본 AI',
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    storage: '15 GB 기본 제공',
    contextWindow: '32,000 토큰',
    modelTier: 'Gemini 4 Hydrogen (표준)',
    primaryModelId: 'gemini-4-hydrogen',
    features: [
      '초고속 보급형 Gemini 4 Hydrogen (170 tok/s) 기본 접근',
      '웹 및 안드로이드/iOS 모바일 앱 사용',
      '15GB 무료 Google Drive / Gmail 저장공간',
      '기본 텍스트 및 이미지 질의응답',
      '구글 검색 실시간 웹 검색 연동',
    ],
    googlePerks: [
      {
        title: '구글 검색 연동',
        description: '실시간 구글 검색 결과 기반으로 최신 정보 제공',
      },
      {
        title: '모바일 음성 대화',
        description: '스마트폰에서 음성으로 간단한 번역 및 정보 탐색',
      },
    ],
    ctaText: '무료로 시작하기',
  },
  {
    id: 'plus',
    name: 'Google AI Plus',
    tagline: '일상 생산성을 가볍게 업그레이드',
    monthlyPrice: 6900,
    annualMonthlyPrice: 5500,
    storage: '400 GB 대용량 스토리지',
    contextWindow: '128,000 토큰',
    modelTier: 'Gemini 4 Hydrogen (우선 처리)',
    primaryModelId: 'gemini-4-hydrogen',
    features: [
      'Gemini 4 Hydrogen 우선 처리 및 사용량 2배 확장',
      '400 GB 구글 드라이브/포토/지메일 통합 스토리지',
      '최대 5명 가족과 클라우드 용량 공유',
      '기본 문서 요약 및 서식 자동 제안',
      'Google 포토 매직 에디터 확장 사용',
    ],
    googlePerks: [
      {
        title: '스토리지 26배 점프',
        description: '기본 15GB에서 400GB로 넉넉한 고화질 사진 및 문서 백업',
      },
      {
        title: '가족 공유 지원',
        description: '추가 요금 없이 가족 5명에게 독립된 스토리지 분할 공유',
      },
    ],
    ctaText: 'Plus 요금제 선택',
  },
  {
    id: 'pro',
    name: 'Google AI Pro',
    tagline: '모든 구글 프리미엄 혜택과 최상위 모델의 결합',
    badge: '가장 인기 · 1개월 무료',
    monthlyPrice: 29000,
    annualMonthlyPrice: 23200,
    storage: '5 TB 초대용량 스토리지',
    contextWindow: '1,000,000 토큰 (책 30권 분량)',
    modelTier: 'Gemini 4 Neon (AA 61점 · 1티어)',
    primaryModelId: 'gemini-4-neon',
    isPopular: true,
    features: [
      'Gemini 4 Neon 올라운더 & Gemini 4 Argon 우선 접근권',
      '5 TB Google One 클라우드 (가족 5인 무료 공유)',
      'Gmail, Docs, Slides, Sheets, Drive 내 Gemini 완벽 내장',
      'NotebookLM Pro: 소스 300개 업로드 & 오디오 팟캐스트 무제한 생성',
      'Deep Research: 수백 개 학술/웹 자료 자동 수집 심층 리포트',
      'Veo 2 초고화질 비디오 생성 및 Imagen 3 포토리얼리스틱',
      'Google Meet 1080p 고화질 + 실시간 AI 자막/회의록 작성',
    ],
    googlePerks: [
      {
        title: '5TB 저장공간 (기본의 330배)',
        description: '4K 영상, 대용량 원본 데이터, RAW 사진까지 평생 걱정 없는 용량',
      },
      {
        title: 'Workspace 인라인 연동',
        description: '지메일, 구글 문서, 슬라이드 화면 안에서 탭 이동 없이 AI 즉시 호출',
      },
      {
        title: 'NotebookLM Pro 팟캐스트',
        description: '전공 서적, 논문, 회사 기획서를 두 진행자의 대화형 오디오로 변환',
      },
      {
        title: 'Google One 패밀리 쉐어링',
        description: '가족 구성원 5명에게 각각 독립적인 스토리지와 프리미엄 혜택 제공',
      },
    ],
    ctaText: '1개월 무료 체험 시작',
  },
  {
    id: 'ultra',
    name: 'Google AI Ultra',
    tagline: '개발자, 파워유저, 기업가를 위한 한계 없는 컴퓨팅',
    badge: '엔지니어 & 파워유저 추천',
    monthlyPrice: 130000,
    annualMonthlyPrice: 104000,
    storage: '30 TB+ 엔터프라이즈 스토리지',
    contextWindow: '2,000,000 토큰 (영상 2시간 분석)',
    modelTier: 'Gemini 4 Carbon (장문 96.2% 심층 엔진)',
    primaryModelId: 'gemini-4-carbon',
    features: [
      'Gemini 4 Carbon 초장문 심층 연구 엔진 + Neon 115 tok/s 병행 가동',
      '200만 토큰 초대형 컨텍스트 윈도우 (풀스택 코드베이스 전체 분석)',
      'Jules AI 자율 코딩 에이전트 & 백그라운드 리팩토링 무제한',
      'Google Colab Pro+ & 월 200 Compute Units (A100/V100 GPU)',
      'Google Cloud Vertex AI 크레딧 및 전용 API 레이트 리밋 확장',
      'Antigravity 자율 에이전트 및 멀티모달 실시간 스트리밍',
    ],
    googlePerks: [
      {
        title: 'Colab GPU 200 컴퓨트 유닛',
        description: '대형 딥러닝 모델 파인튜닝과 데이터 분석을 클라우드 GPU에서 즉시 가동',
      },
      {
        title: 'Jules AI 코딩 에이전트',
        description: 'GitHub 레포지토리를 직접 읽고 버그 수정부터 PR 제출까지 전자동 처리',
      },
      {
        title: '초대용량 30TB+ 인프라',
        description: '빅데이터셋, AI 학습용 원시 영상, 모델 체크포인트 아카이빙',
      },
    ],
    ctaText: 'Ultra 요금제 상담 / 시작',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '내일 오전까지 150페이지 분량의 전공 서적/회사 보고서/기획 문서를 읽고 요약해야 한다면?',
    situation: '과제 및 서류 마감 압박',
    options: [
      {
        text: 'PDF 통째로 집어넣고 "핵심 요약 5줄이랑 10분 오디오 팟캐스트 만들어줘" 시킨다',
        subtext: '효율과 귀로 듣는 멀티태스킹을 추구함',
        targetScore: { midnight: 3, audio: 3, hoarder: 1 },
      },
      {
        text: '목차와 결론만 복사해서 중요한 3페지만 요약해달라고 짧게 묻고 칼퇴/취침 준비한다',
        subtext: '핵심만 빠르게 파악하고 휴식하고 싶음',
        targetScore: { inbox: 2, minimalist: 3, slide: 1 },
      },
      {
        text: '보고서의 핵심 데이터를 예쁜 다이어그램과 인포그래픽 이미지로 시각화해달라고 한다',
        subtext: '시각적 완성도와 발표 전달력이 최우선',
        targetScore: { creator: 3, slide: 3, nomad: 1 },
      },
      {
        text: '자동화 스크립트나 AI 질의응답을 활용해 필요한 항목만 데이터베이스처럼 뽑아낸다',
        subtext: '기술적이고 체계적인 데이터 파이프라인 선호',
        targetScore: { architect: 3, singularity: 2, nomad: 1 },
      },
    ],
  },
  {
    id: 2,
    question: '아침에 출근/등교하자마자 쏟아지는 이메일과 단톡방 공지 25개를 마주했을 때?',
    situation: '일상 커뮤니케이션 & 메신저 처리',
    options: [
      {
        text: '지메일 안에서 AI 사이드패널 켜고 "정중하게 수락" or "일정 조율" 1클릭 답장으로 5분 만에 끝낸다',
        subtext: '도메인 밖으로 나가는 시간도 아까운 칼퇴/시간 절약 마스터',
        targetScore: { inbox: 4, nomad: 2, minimalist: 1 },
      },
      {
        text: '첨부파일(PDF, 엑셀)들을 구글 드라이브에 전부 넣고 전체 통합 요약 리포트를 만든다',
        subtext: '모든 자료를 아카이빙하고 한눈에 파악해야 직성이 풀림',
        targetScore: { hoarder: 3, slide: 2, midnight: 2 },
      },
      {
        text: '중요한 공지만 복사해서 무료 AI 창에 "학생/팀원들에게 알기 쉽게 3줄 요약해줘" 하고 공지 띄운다',
        subtext: '추가 결제 없이도 센스 있게 무료 기능을 100% 활용',
        targetScore: { minimalist: 4, inbox: 1 },
      },
      {
        text: '반복되는 질문과 문의를 자동으로 필터링하고 답변 초안을 생성하는 업무 자동화를 세팅한다',
        subtext: '반복 업무를 시스템화하여 영구적으로 제거',
        targetScore: { architect: 4, singularity: 2 },
      },
    ],
  },
  {
    id: 3,
    question: '다가오는 주말 친구들과의 여행 계획이나 연인과의 데이트 코스를 짤 때 당신의 행동은?',
    situation: '여행 계획 및 일상 라이프',
    options: [
      {
        text: '구글 지도와 연동해서 2박 3일 시간대별 최적 이동 동선과 숨은 로컬 맛집 리스트를 표로 쫙 뽑는다',
        subtext: '알찬 일정과 스트레스 없는 완벽한 동선 계획 추구',
        targetScore: { nomad: 4, inbox: 2, slide: 1 },
      },
      {
        text: '인스타 감성 카페와 포토스팟을 찾아 예쁜 일정표 슬라이드와 카드 이미지로 꾸며 공유한다',
        subtext: '감성적인 비주얼과 인생샷 남기기가 최고의 목적',
        targetScore: { creator: 4, slide: 3 },
      },
      {
        text: '숙소·교통비·식비 1원 단위 정산 엑셀 수식을 짜서 최저가 가성비 코스를 짠다',
        subtext: '알뜰하고 똑똑한 예산 집행이 최우선',
        targetScore: { minimalist: 4, slide: 2 },
      },
      {
        text: '방문할 미술관/유적지의 역사와 전시 해설 오디오를 생성해서 이동 중 팟캐스트로 들을 준비를 한다',
        subtext: '지적인 호기심을 채우는 맞춤형 가이드 투어',
        targetScore: { audio: 4, midnight: 2 },
      },
    ],
  },
  {
    id: 4,
    question: '스마트폰 사진첩과 구글 드라이브 용량이 꽉 찼다는 빨간색 경고 알림이 떴을 때?',
    situation: '데이터 저장 및 스마트폰 용량 현실',
    options: [
      {
        text: '여행 사진, 반려동물 4K 영상, 옛날 과제 파일 절대 못 지움! 5TB 대용량 클라우드로 가족과 나눠 쓴다',
        subtext: '파일 삭제는 죄악, 넉넉한 스토리지로 마음의 평화 확보',
        targetScore: { hoarder: 4, creator: 2, midnight: 1 },
      },
      {
        text: '15GB 무료 한도 안에서 용량 큰 동영상부터 휴지통 비우고 카톡 캐시 지우며 알뜰하게 버틴다',
        subtext: '가성비가 최고, 불필요한 월 구독료 지출은 용납 못 함',
        targetScore: { minimalist: 4, audio: 1 },
      },
      {
        text: '수업 필기 PDF와 업무 서류만 연도별/프로젝트별로 칼각 폴더 정리하고 불필요한 건 정리한다',
        subtext: '체계적인 폴더 정리와 문서 클라우드 협업 중심',
        targetScore: { slide: 3, inbox: 2, nomad: 2 },
      },
      {
        text: '대용량 딥러닝 데이터셋, 4K 영상 렌더링 파일, 개발 소스를 고속 클라우드에 영구 백업한다',
        subtext: '대용량 자산과 인프라 관리가 생명선',
        targetScore: { architect: 4, singularity: 2 },
      },
    ],
  },
  {
    id: 5,
    question: '발표용 PPT 슬라이드, 포스터 디자인, 교육 자료나 서류 작성을 해야 할 때 당신의 스타일은?',
    situation: '디자인, 교육, 서류 작성 등 창작 작업',
    options: [
      {
        text: '줄글로 된 거친 아이디어를 넣고 "대표님 보고용 / 교수님 제출용 10장 슬라이드"로 뚝딱 구조화한다',
        subtext: '구글 문서(Docs)와 슬라이드(Slides)의 빠른 서식 변환 지배자',
        targetScore: { slide: 4, creator: 2, inbox: 1 },
      },
      {
        text: 'Imagen 3로 상상한 비주얼을 4K 초고화질 포토리얼 이미지로 뽑아내어 발표 디자인을 완성한다',
        subtext: '스톡 사진 결제 없이 독보적인 비주얼 퀄리티를 만들어냄',
        targetScore: { creator: 4, nomad: 2 },
      },
      {
        text: '누구나 이해하기 쉬운 친절한 비유, 단계별 퀴즈, 맞춤형 해설을 담은 학습 가이드로 엮어낸다',
        subtext: '교육, 과외, 튜터링처럼 지식을 쉽게 전달하는 능력 탁월',
        targetScore: { audio: 3, midnight: 4 },
      },
      {
        text: '남들이 며칠 걸릴 반복 코드나 복잡한 알고리즘을 Jules 코딩 에이전트로 단숨에 해결한다',
        subtext: '기술적인 난제와 로직 구현의 완결성을 중시',
        targetScore: { architect: 4, singularity: 2 },
      },
    ],
  },
  {
    id: 6,
    question: '출퇴근길이나 등하굣길 대중교통 안에서 당신의 손과 귀는 주로 무엇을 하나요?',
    situation: '이동 시간 & 일상 자투리 활용',
    options: [
      {
        text: '에어팟 끼고 아까 업로드해둔 책/강의/트렌드 자료의 AI 팟캐스트 오디오 브리핑을 1.5배속으로 듣는다',
        subtext: '걷거나 이동하는 동안 귀로 지식을 폭식함',
        targetScore: { audio: 4, midnight: 2, singularity: 1 },
      },
      {
        text: '스마트폰으로 유튜브 쇼츠/릴스 알고리즘을 분석하며 바이럴될 썸네일과 스토리보드 구상 중',
        subtext: '시각 트렌드 캐치와 콘텐츠 아이디어 발굴',
        targetScore: { creator: 4, nomad: 2 },
      },
      {
        text: '모바일 지메일과 메신저를 훑으며 도착 전에 처리할 수 있는 간단한 서류와 답장을 미리 쳐낸다',
        subtext: '도착하자마자 여유를 확보하기 위한 사전 정시퇴근 준비',
        targetScore: { inbox: 3, slide: 2 },
      },
      {
        text: '새로 나온 AI 업데이트 소식이나 글로벌 테크 뉴스, 신기술 릴리즈 노트를 훑어본다',
        subtext: '새로운 기술 스택과 미래 트렌드 탐색에 가슴이 뜀',
        targetScore: { singularity: 4, architect: 2 },
      },
    ],
  },
  {
    id: 7,
    question: '당신이 상상하는 가장 완벽한 "AI가 대신 일해주는 이상적인 하루"는?',
    situation: '궁극의 생산성 & 워라밸 판타지',
    options: [
      {
        text: '내 지메일, 캘린더, 문서가 알아서 회의록 쓰고 답장 보내고 서류 정리해 줘서 오후 5시 칼퇴하는 삶',
        subtext: '루틴 업무의 완전한 자동화와 저녁이 있는 삶',
        targetScore: { inbox: 4, slide: 2, nomad: 2 },
      },
      {
        text: '두꺼운 원서나 전문 서적을 1초 만에 흡수해서 내 귀에 맞춤형 라디오 강의로 들려주는 개인 과외 튜터',
        subtext: '지식 습득 속도가 남들의 10배가 되는 특이점',
        targetScore: { audio: 4, midnight: 3 },
      },
      {
        text: '아이디어 메모 한 줄 던지면 4K 비주얼, 영상 클립, 홍보용 웹페이지까지 완성되어 바이럴 터지는 세상',
        subtext: '상상하는 모든 창작물이 즉시 현실이 되는 창작 자유',
        targetScore: { creator: 4, nomad: 2 },
      },
      {
        text: 'Jules 코딩 에이전트가 백엔드와 인프라를 알아서 구축하고 배포해 1인 유니콘 기업을 운영하는 삶',
        subtext: '기술의 힘으로 혼자서도 기업 규모를 이끄는 아키텍트',
        targetScore: { architect: 4, singularity: 3 },
      },
    ],
  },
];

export const PERSONA_RESULTS: Record<string, PersonaResult> = {
  midnight: {
    id: 'midnight',
    title: '마감 30분 전의 벼락치기 연금술사',
    englishTitle: 'The Midnight Paper Hacker',
    badge: '학점 & 마감 구원자',
    emoji: '⚡',
    quote: '"교수님 죄송합니다... 아니, 완벽하게 제출 완료했습니다."',
    traits: ['#카페인_혈중농도_80%', '#마감_1시간전_각성', '#PDF_200쪽_10초요약', '#NotebookLM_맹신도'],
    analysisText:
      '당신은 평소에는 여유를 즐기다 마감 직전 초인적인 아드레날린으로 세상을 구하는 타입입니다. 방대한 분량의 전공 서적이나 논문을 일일이 읽을 시간이 절대적으로 부족하지만, 남들보다 빠르게 핵심을 짚어내는 직관이 뛰어납니다. 당신에게 필요한 것은 방대한 문서를 통째로 삼켜 요약하고 시험 족보를 뽑아주는 강력한 AI 파트너입니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-neon',
    compatibilityBest: '출퇴근길 3배속 지식 폭식가',
    compatibilityWorst: '1원도 허투루 안 쓰는 가성비 구두쇠',
    cheatCodes: [
      {
        toolName: 'NotebookLM Pro 300개 소스 업로드',
        action: '전공 서적 PDF 5권과 교수님 강의 녹음 파일을 하나의 노트북에 업로드',
        proTip: '질문창에 "기말고사 객관식 10문제와 서술형 모범답안 3개를 출처 페이지와 함께 작성해줘"라고 입력하세요. 환각 없이 원문 페이지만 인용합니다.',
      },
      {
        toolName: '100만 토큰 컨텍스트 윈도우',
        action: '논문 15편과 레퍼런스 문서를 통째로 프롬프트에 드래그 앤 드롭',
        proTip: '"각 논문의 연구 방법론과 한계점을 비교 매트릭스 표로 정리해줘"라고 명령하면 30초 만에 서론/본론 구조가 잡힙니다.',
      },
      {
        toolName: 'Google Docs 인라인 "Help me write"',
        action: '구글 문서에서 빈 페이지를 띄우고 AI에게 개요 확장을 지시',
        proTip: '초안 작성 후 "학술적인 톤으로 문장 다듬기" 기능을 쓰면 교수님도 감탄하는 고급 문체로 변환됩니다.',
      },
    ],
  },
  inbox: {
    id: 'inbox',
    title: '오후 5시 59분 칼퇴 수호자',
    englishTitle: 'Inbox Ninja & Meeting Slayer',
    badge: '정시 퇴근 보장',
    emoji: '💼',
    quote: '"메일 쓰느라 야근하는 건 내 사전에 없다. 1클릭이면 끝."',
    traits: ['#칼퇴요정', '#지메일_탭이동_극혐', '#원클릭_정중답장', '#Meet_AI요약_필수'],
    analysisText:
      '당신은 불필요한 행정 업무와 끝없는 이메일 타래에서 가장 큰 피로를 느낍니다. 탭을 이리저리 이동하며 복사/붙여넣기 하는 것조차 에너지 낭비라 생각하며, 업무를 가장 컴팩트하게 끝내고 저녁이 있는 삶을 사수하는 워크 스마트의 정석입니다. 구글 워크스페이스 화면 안에서 모든 걸 해결하는 내장형 AI가 최고의 무기입니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-hydrogen',
    compatibilityBest: '대표님 보고서 전담 PPT 마법사',
    compatibilityWorst: '지구 멸망할 때까지 파일 모으는 수집광',
    cheatCodes: [
      {
        toolName: 'Gmail In-Line 사이드패널',
        action: '10개 이상 길게 이어진 해외 바이어 메일 타래 열기',
        proTip: '"핵심 요구사항 3줄 요약 후 수락하되 다음 주 미팅 일정을 제안하는 영문 답장 초안 작성" 버튼 클릭 1번으로 작성 후 바로 발송하세요.',
      },
      {
        toolName: 'Google Meet 실시간 AI 회의록 & 번역',
        action: '외국계 파트너사와의 회의 중 "Take notes for me" 켜두기',
        proTip: '회의가 끝나자마자 Google Docs에 참석자별 액션 아이템과 타임스탬프 요약본이 자동 생성되어 드라이브에 저장됩니다.',
      },
      {
        toolName: 'Google Calendar 스마트 일정 스케줄링',
        action: 'Gmail 본문 내 일정 제안 텍스트를 AI가 인식하여 캘린더 초대장 자동 생성',
        proTip: '참석자들의 빈 시간대를 자동으로 탐색하여 Meet 화상회의 링크와 함께 한 번에 전송합니다.',
      },
    ],
  },
  architect: {
    id: 'architect',
    title: '카페인 과다복용 1인 풀스택 건축가',
    englishTitle: 'Lone Wolf Terminal Nomad',
    badge: '1인 유니콘 개발자',
    emoji: '💻',
    quote: '"주니어 3명보다 잘 짜는 AI 에이전트 하나가 백배 낫다."',
    traits: ['#터미널_상주', '#비동기_성애자', '#Colab_GPU_풀가동', '#Jules_코딩에이전트'],
    analysisText:
      '당신은 혼자서 기획부터 프론트, 백엔드, 인프라까지 다 해치우는 올라운더 개발자입니다. 단순 보일러플레이트 코딩보다는 고차원적인 아키텍처 설계와 비즈니스 로직에 집중하고 싶어 합니다. 200만 토큰 컨텍스트에 대규모 리포지토리를 집어넣고 메모리 누수와 리팩토링을 자동화하는 최상위 컴퓨팅 환경이 절실합니다.',
    recommendedPlanId: 'ultra',
    recommendedPlanName: 'Google AI Ultra / Pro',
    recommendedModelId: 'gemini-4-carbon',
    compatibilityBest: '특이점이 온다며 기술덕질하는 얼리어답터',
    compatibilityWorst: '1원도 허투루 안 쓰는 가성비 구두쇠',
    cheatCodes: [
      {
        toolName: 'Jules AI 코딩 에이전트 & GitHub 연동',
        action: '수만 줄 레거시 코드베이스의 이슈 티켓을 Jules에게 할당',
        proTip: '에이전트가 백그라운드에서 단위 테스트를 실행하며 버그 수정 PR(Pull Request)과 diff를 스스로 생성합니다.',
      },
      {
        toolName: 'Colab Pro+ 200 Compute Units (GPU A100)',
        action: '로컬 PC 팬 소음 없이 클라우드 고성능 GPU에서 파이토치 모델 학습',
        proTip: '구글 드라이브와 마운트하여 5TB 저장소에 대용량 데이터셋을 두고 체크포인트를 즉시 저장/로드하세요.',
      },
      {
        toolName: '200만 토큰 풀스택 코드베이스 분석',
        action: '전체 프로젝트의 src/ 폴더 zip 파일을 Gemini 창에 드래그 앤 드롭',
        proTip: '"마이크로서비스 간 비동기 이벤트 핸들러에서 데드락 발생 가능성이 있는 모든 지점을 찾아줘"라고 묻고 완벽한 패치 코드를 얻으세요.',
      },
    ],
  },
  creator: {
    id: 'creator',
    title: '쇼츠·릴스 무한복제 비주얼 폭격기',
    englishTitle: 'Hyper-Viral Content Alchemist',
    badge: '조회수 100만 보증수표',
    emoji: '🎬',
    quote: '"상상한 비주얼이 3초 만에 4K와 비디오로 구현되는 쾌감."',
    traits: ['#알고리즘_지배자', '#Veo2_비디오_마스터', '#Imagen3_포토리얼', '#용량_5TB_필수'],
    analysisText:
      '당신은 트렌드를 누구보다 빠르게 포착하고 시각적 임팩트로 대중을 사로잡는 크리에이터입니다. 고화질 이미지와 모션 영상 클립 제작에 많은 시간을 쏟으며, 4K 소스와 원본 영상 때문에 늘 드라이브 용량 부족에 시달립니다. Imagen 3의 섬세한 프롬프트 표현력과 Veo 2 비디오 생성, 그리고 5TB 넉넉한 스토리지의 조합이 날개를 달아줍니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-neon',
    compatibilityBest: '방구석에서 글로벌 정복하는 디지털 노마드',
    compatibilityWorst: '1원도 허투루 안 쓰는 가성비 구두쇠',
    cheatCodes: [
      {
        toolName: 'Imagen 3 포토리얼리스틱 렌더링',
        action: '유튜브 썸네일 및 블로그 메인 비주얼용 초고해상도 프롬프트 작성',
        proTip: '"Cinematic 8k, photorealistic natural lighting, shot on 35mm lens" 키워드를 붙여 스톡 사진 구매 비용을 월 수십만 원 절약하세요.',
      },
      {
        toolName: 'Veo 2 AI 시네마틱 비디오 클립',
        action: '쇼츠 인트로용 6초 분량의 역동적인 카메라 무빙 영상 생성',
        proTip: '텍스트 프롬프트뿐 아니라 생성된 정지 이미지를 기반으로 부드러운 패닝/줌인 비디오 클립을 확장 생성할 수 있습니다.',
      },
      {
        toolName: 'Google One 5TB 대용량 클라우드',
        action: '4K 영상 프로젝트 파일과 방대한 사운드 이펙트 라이브러리 백업',
        proTip: 'Google 포토 매직 에디터의 무제한 AI 지우개와 인물 보정 기능을 모바일에서 자유롭게 활용하세요.',
      },
    ],
  },
  minimalist: {
    id: 'minimalist',
    title: '1원도 허투루 안 쓰는 가성비 구두쇠 분석가',
    englishTitle: 'Smart Minimalist Economist',
    badge: '현명한 실속파',
    emoji: '🧮',
    quote: '"무료 기능만 제대로 털어먹어도 상위 10% 생산성 나옵니다."',
    traits: ['#구독_다이어트', '#무료_알뜰족', '#Hydrogen_초고속활용', '#체험판_칼해지_고수'],
    analysisText:
      '당신은 남들이 유행 따라 결제할 때 묵묵히 무료 티어의 스펙을 끝까지 뜯어보고 효율을 극대화하는 알뜰 실속파입니다. 무작정 비싼 요금제를 쓰기보다, 현재 필요한 기능이 무엇인지 정확히 파악하고 가성비 최고의 선택을 내립니다. Gemini 4 Hydrogen 기반 무료 티어와 필요할 때만 가입하는 Plus(₩6,900) 또는 Pro 1개월 무료 체험이 가장 똑똑한 전략입니다.',
    recommendedPlanId: 'free',
    recommendedPlanName: 'Gemini Free 또는 Google AI Plus',
    recommendedModelId: 'gemini-4-hydrogen',
    compatibilityBest: '대표님 보고서 전담 PPT 마법사',
    compatibilityWorst: '카페인 과다복용 1인 풀스택 건축가',
    cheatCodes: [
      {
        toolName: 'Gemini 4 Hydrogen (170 tok/s) 실시간 검색 연동 (무료)',
        action: '무료 버전의 초고속 응답과 최신 구글 검색 그라운딩 기능 100% 활용',
        proTip: '"오늘자 최신 환율 정보와 주요 테크 뉴스 5줄 요약해줘"처럼 실시간 웹 정보가 필요한 질문을 비용 없이 무제한으로 던지세요.',
      },
      {
        toolName: 'Google AI Pro 1개월 무료 체험 전략적 활용',
        action: '대형 시험이나 프로젝트 마감 달에 1개월 무료 체험 활성화',
        proTip: '한 달 동안 5TB 용량과 최상위 모델, Workspace 연동 기능을 집중적으로 써서 프로젝트를 끝내고 필요시 언제든 클릭 한 번으로 해지하세요.',
      },
      {
        toolName: 'Google AI Plus (월 ₩6,900) 실속 업그레이드',
        action: '스토리지 15GB 한계에 부딪혔을 때 커피 1잔 값으로 400GB 확보',
        proTip: '가족 5명과 스토리지를 공유하면 인당 월 1,300원 수준으로 400GB 클라우드를 누릴 수 있습니다.',
      },
    ],
  },
  slide: {
    id: 'slide',
    title: '대표님 보고서 전담 PPT 마법사',
    englishTitle: 'Executive Slide Maestro',
    badge: '보고서의 신',
    emoji: '📊',
    quote: '"줄글 10줄만 주면, 내일 오전 이사회 통과할 덱으로 바뀝니다."',
    traits: ['#슬라이드_디자이너', '#데이터_시각화', '#Docs_연동', '#보고서_통과율_100%'],
    analysisText:
      '당신은 팀원들의 거친 메모와 미완성 아이디어를 임원진이 사랑하는 완벽한 기획서와 프레젠테이션으로 탈바꿈시키는 핵심 인재입니다. 텍스트를 구조화하고 설득력 있는 시각 자료로 만드는 능력이 뛰어납니다. Google Docs와 Slides에 직접 내장되어 클릭 한 번에 레이아웃과 톤앤매너를 맞춰주는 Workspace AI가 업무 시간을 70% 단축해 줍니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-neon',
    compatibilityBest: '오후 5시 59분 칼퇴 수호자',
    compatibilityWorst: '마감 30분 전의 벼락치기 연금술사',
    cheatCodes: [
      {
        toolName: 'Google Slides AI 발표자료 자동 생성',
        action: '슬라이드 내 패널에서 "신규 AI 구독 서비스 런칭 전략 10장 구성해줘" 입력',
        proTip: '슬라이드별 목차, 불릿 포인트, 발표자 노트(스크립트)까지 한 번에 채워지며 어울리는 배경 이미지도 자동 생성됩니다.',
      },
      {
        toolName: 'Google Sheets 복잡한 수식 및 피벗 자동화',
        action: '구글 시트에서 "월별 매출 데이터에서 이탈률 15% 이상인 세그먼트 추출 수식 작성" 지시',
        proTip: 'VLOOKUP, INDEX-MATCH 복합 수식과 조건부 서식을 1초 만에 적용하고 차트를 자동 렌더링합니다.',
      },
      {
        toolName: 'Deep Research 심층 시장 분석 리포트',
        action: '경쟁사 분석 및 최신 시장 점유율 리서치 에이전트 가동',
        proTip: 'Gemini Advanced의 심층 리서치 모드를 켜면 수십 개의 신뢰할 수 있는 소스를 교차 검증한 8페이지 분량의 마크다운 보고서가 완성됩니다.',
      },
    ],
  },
  audio: {
    id: 'audio',
    title: '출퇴근길 3배속 지식 폭식가',
    englishTitle: 'Audio Knowledge Devourer',
    badge: '지식 흡수율 최강자',
    emoji: '🎧',
    quote: '"두꺼운 책 읽을 시간 없다고요? 전 걸으면서 귀로 듣는데요."',
    traits: ['#NotebookLM_오디오팟캐스트', '#에어팟_필수', '#3배속_청취', '#출퇴근_갓생'],
    analysisText:
      '당신은 시간 효율을 극도로 중시하며, 눈으로 텍스트를 읽는 것보다 귀로 들으며 이동하거나 운동하는 멀티태스킹을 즐깁니다. 트렌드 서적이나 긴 기술 아티클을 두 명의 AI 진행자가 맛깔나게 해설해 주는 팟캐스트로 바꾸는 순간 당신의 지식 흡수율은 상위 1%로 폭발합니다. NotebookLM Pro의 무제한 오디오 생성 기능이 당신의 뇌를 업그레이드합니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-hydrogen',
    compatibilityBest: '마감 30분 전의 벼락치기 연금술사',
    compatibilityWorst: '1원도 허투루 안 쓰는 가성비 구두쇠',
    cheatCodes: [
      {
        toolName: 'NotebookLM Pro 오디오 개요 (Audio Overview)',
        action: '해외 영문 서적 1권이나 세미나 녹취록 전체를 업로드 후 오디오 생성 클릭',
        proTip: '두 명의 AI 호스트가 핵심 맥락과 비유를 곁들여 라디오 토크쇼처럼 풀어서 설명해 줍니다. 한국어 자연스러운 대화 청취 가능!',
      },
      {
        toolName: '스마트폰 백그라운드 재생 & 이동 중 청취',
        action: '생성된 오디오 파일을 구글 드라이브에 저장하여 출퇴근길 버스/지하철에서 청취',
        proTip: '배속 조절과 타임스탬프 바로가기를 통해 궁금한 원문 구절을 탭 한 번으로 바로 확인할 수 있습니다.',
      },
      {
        toolName: '인터뷰 녹음 파일 자동 텍스트 변환 및 팟캐스트화',
        action: '1시간짜리 회의나 인터뷰 스마트폰 음성 녹음을 드라이브에 올리고 요약 요청',
        proTip: '화자 분리와 핵심 의사결정 사항이 일목요연하게 텍스트로 정리되고 5분 브리핑 클립이 생성됩니다.',
      },
    ],
  },
  hoarder: {
    id: 'hoarder',
    title: '지구 멸망할 때까지 파일 모으는 테라바이트 수집광',
    englishTitle: 'Infinite Drive Hoarder',
    badge: '데이터 보관소장',
    emoji: '🗄️',
    quote: '"삭제 버튼은 어디 쓰는 건가요? 5TB 채우는 재미로 삽니다."',
    traits: ['#5TB_대용량', '#삭제불가_수집벽', '#가족5인_공유', '#드라이브_영구보존'],
    analysisText:
      '당신은 10년 전 찍은 여행 사진부터 대학 시절 과제물, 원본 영상 소스까지 단 하나의 파일도 지우지 못하는 디지털 아카이비스트입니다. 언제든 저장공간 경고가 뜰 때마다 심장이 철렁 내려앉았을 것입니다. Google AI Pro의 5TB(기본의 330배!) 초대용량 클라우드와 가족 공유 기능은 당신에게 영원한 마음의 평화를 선물합니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-carbon',
    compatibilityBest: '쇼츠·릴스 무한복제 비주얼 폭격기',
    compatibilityWorst: '오후 5시 59분 칼퇴 수호자',
    cheatCodes: [
      {
        toolName: 'Google One 5TB 스토리지 가족 공유 (Family Sharing)',
        action: '가족 그룹을 만들고 부모님, 배우자, 형제 최대 5명에게 초대장 발송',
        proTip: '서로의 파일은 프라이빗하게 분리되면서 5TB 용량을 함께 쓸 수 있어 가족 전체의 클라우드 구독료를 단번에 해결합니다.',
      },
      {
        toolName: 'Google 포토 원본 무손실 백업 + 매직 에디터',
        action: '스마트폰의 수만 장 사진과 4K 영상을 화질 저하 없이 원본 그대로 자동 동기화',
        proTip: 'AI 검색창에 "2023년 제주도 바닷가에서 강아지와 찍은 사진"처럼 문장으로 검색하면 1초 만에 찾아냅니다.',
      },
      {
        toolName: '100만 토큰으로 10년 치 아카이브 검색',
        action: '수년간 모아둔 개인 메모와 프로젝트 일지 폴더를 Gemini에 업로드',
        proTip: '"내가 2021년도에 기획했던 모바일 앱 프로젝트에서 쓰려던 수익화 모델 아이디어가 뭐였지?"라고 물어보세요.',
      },
    ],
  },
  singularity: {
    id: 'singularity',
    title: '특이점이 온다며 기술덕질하는 얼리어답터',
    englishTitle: 'Singularity Pioneer',
    badge: '차세대 테크 선구자',
    emoji: '🚀',
    quote: '"새 모델 출시됐다고요? 벤치마크 점수부터 뜯어봅시다."',
    traits: ['#최신모델_광', '#Gemini4_Carbon_Neon', '#Antigravity_실험', '#특이점_전도사'],
    analysisText:
      '당신은 새로운 AI 모델과 업데이트 소식이 뜨면 새벽에도 잠들지 못하고 릴리즈 노트를 정독하는 프론티어 테크 탐험가입니다. 남들이 챗봇으로 삼행시 지을 때 에이전트 자율 루프와 추론 체인을 테스트합니다. 구글의 최첨단 Gemini 4 연구 성과가 가장 먼저 반영되는 플래그십 모델과 차세대 실험 기능들을 누구보다 먼저 맛보아야 직성이 풀립니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro / Ultra',
    recommendedModelId: 'gemini-4-carbon',
    compatibilityBest: '카페인 과다복용 1인 풀스택 건축가',
    compatibilityWorst: '1원도 허투루 안 쓰는 가성비 구두쇠',
    cheatCodes: [
      {
        toolName: 'Gemini 최상위 플래그십 우선 탑재권',
        action: '복잡한 다단계 논리 퍼즐, 심층 수학 문제, 양자 컴퓨팅 원리 질의',
        proTip: '생각 과정(Chain-of-Thought)을 실시간으로 추적하며 가장 높은 벤치마크 추론 성능을 직접 체감할 수 있습니다.',
      },
      {
        toolName: 'Deep Research 에이전트 자율 탐색',
        action: '"2026년 이후 실리콘 포토닉스와 AI 가속기 시장 전망" 주제로 리서치 요청',
        proTip: 'AI가 스스로 웹 검색 쿼리를 수십 번 변경하며 심층 논문과 기술 백서를 탐색해 종합 보고서를 스스로 엮어냅니다.',
      },
      {
        toolName: 'Google AI Studio & Vertex AI 크레딧 연계',
        action: 'API 키를 발급받아 나만의 맞춤형 에이전트 및 시스템 프롬프트 실험',
        proTip: 'Gemini의 고성능 멀티모달 오디오/비디오 실시간 스트리밍 기능을 직접 프로토타이핑하세요.',
      },
    ],
  },
  nomad: {
    id: 'nomad',
    title: '방구석에서 글로벌 정복하는 디지털 노마드',
    englishTitle: 'Global Borderless Operator',
    badge: '국경 없는 1인 기업',
    emoji: '🌍',
    quote: '"노트북 하나와 구글 생태계만 있으면 전 세계가 내 사무실."',
    traits: ['#해외클라이언트_원격', '#실시간_외국어_협업', '#5TB_클라우드', '#어디서나_작업'],
    analysisText:
      '당신은 장소에 구애받지 않고 전 세계를 무대로 일하는 자유로운 영혼의 소유자입니다. 해외 파트너와의 비즈니스 이메일, 다국어 계약서 검토, 시차가 다른 동료들과의 비동기 협업이 일상입니다. 지메일 실시간 번역 교정, Google Meet 다국어 자막, 그리고 언제 어디서든 접속 가능한 5TB 고속 클라우드가 당신의 든든한 글로벌 지사가 되어줍니다.',
    recommendedPlanId: 'pro',
    recommendedPlanName: 'Google AI Pro (첫 달 무료)',
    recommendedModelId: 'gemini-4-neon',
    compatibilityBest: '쇼츠·릴스 무한복제 비주얼 폭격기',
    compatibilityWorst: '마감 30분 전의 벼락치기 연금술사',
    cheatCodes: [
      {
        toolName: 'Workspace 다국어 실시간 비즈니스 번역',
        action: '영문/일문/스페인어 계약서 및 인보이스를 Docs에 올리고 검토 지시',
        proTip: '단순 번역기가 아닌 비즈니스 법률 문맥을 고려한 뉘앙스 교정과 잠재적 리스크 조항 요약을 받아보세요.',
      },
      {
        toolName: 'Google Meet 글로벌 미팅 실시간 AI 자막',
        action: '해외 클라이언트 화상 미팅 시 한국어 실시간 번역 자막 활성화',
        proTip: '원어민의 빠른 억양도 놓치지 않고 텍스트로 보며, 미팅 종료 즉시 영문 회의록과 액션 아이템이 공유됩니다.',
      },
      {
        toolName: '오프라인 동기화 & 5TB 어디서나 접속',
        action: '비행기 안이나 네트워크가 불안정한 해외 카페에서도 Drive 오프라인 모드 가동',
        proTip: '모든 대용량 작업 파일이 클라우드에 안전하게 버전 관리되어 노트북 분실이나 고장에도 즉시 다른 기기에서 복원됩니다.',
      },
    ],
  },
};

export const WORK_PERSONAS: WorkPersona[] = [
  {
    id: 'student',
    role: '대학생 & 대학원생',
    badge: '학점 A+ & 논문 완성',
    painPoint: '수백 페이지의 원서와 논문, 겹치는 과제 마감으로 밤샘의 연속',
    solution: 'NotebookLM Pro로 전공 서적 팟캐스트화 + Docs 인라인 논문 요약',
    beforeVsAfter: [
      {
        task: '200p 원서 읽고 발표 준비',
        before: '밤새워 번역기 돌리며 12시간 소요',
        after: '오디오 팟캐스트로 30분 만에 개념 정복',
        savedHours: '11.5시간 절약',
      },
      {
        task: '기말고사 족보 및 예상문제 추출',
        before: '선배 족보 구걸 및 수작업 정리 (6시간)',
        after: 'PDF 출처 기반 모범답안 1분 자동 생성',
        savedHours: '5.8시간 절약',
      },
    ],
    primaryTools: ['NotebookLM Pro', 'Google Docs In-Line', '100만 토큰 컨텍스트'],
  },
  {
    id: 'developer',
    role: '개발자 & 엔지니어',
    badge: '버그 박멸 & 1인 풀스택',
    painPoint: '레거시 코드 디버깅, 스택오버플로우 검색 반복, 클라우드 GPU 부족',
    solution: 'Jules 코딩 에이전트 자율 리팩토링 + Colab Pro+ GPU 가속',
    beforeVsAfter: [
      {
        task: '대규모 코드베이스 메모리 누수 추적',
        before: '로그 찍고 프로파일러 돌리며 이틀 소모',
        after: 'Jules 에이전트가 원인 파악 및 diff PR 생성',
        savedHours: '14시간 절약',
      },
      {
        task: '딥러닝 모델 파인튜닝 실험',
        before: '로컬 PC 과열 및 GPU 메모리 OOM 에러',
        after: 'Colab 200 Compute Units 클라우드 A100 가동',
        savedHours: '8시간 절약',
      },
    ],
    primaryTools: ['Jules AI Coding Agent', 'Colab 200 Compute Units', '200만 토큰 윈도우'],
  },
  {
    id: 'office',
    role: '직장인 & 마케터',
    badge: '칼퇴 보장 & 보고서 마스터',
    painPoint: '매일 쏟아지는 이메일 답장과 끝없는 슬라이드 PPT 제작 야근',
    solution: 'Gmail 사이드패널 1클릭 답장 + Slides 기획서 자동 생성',
    beforeVsAfter: [
      {
        task: '해외 바이어 메일 15통 답장 처리',
        before: '번역기 켜고 톤앤매너 고치며 2시간 소요',
        after: '지메일 AI 추천 템플릿 클릭 5분 만에 발송',
        savedHours: '1.9시간 절약',
      },
      {
        task: '임원 보고용 15장 전략 슬라이드',
        before: '레이아웃 맞추고 이미지 찾느라 반나절',
        after: 'Docs 개요를 Slides로 원클릭 변환 및 디자인',
        savedHours: '4시간 절약',
      },
    ],
    primaryTools: ['Gmail Side Panel', 'Google Slides AI', 'Google Meet 회의록'],
  },
  {
    id: 'creator',
    role: '크리에이터 & 1인 창업가',
    badge: '바이럴 콘텐츠 & 5TB 보관',
    painPoint: '고화질 썸네일 제작 비용, 4K 영상 원본 백업 용량 부족',
    solution: 'Imagen 3 포토리얼 렌더링 + Veo 2 비디오 + 5TB Google One',
    beforeVsAfter: [
      {
        task: '유튜브 썸네일 & 블로그 시각 자료',
        before: '스톡 이미지 사이트 유료 결제 및 합성 3시간',
        after: 'Imagen 3 4K 포토리얼 생성 30초 완성',
        savedHours: '2.8시간 절약',
      },
      {
        task: '영상 프로젝트 원본 및 외장하드 관리',
        before: '외장하드 들고 다니며 용량 부족 허덕임',
        after: '5TB 클라우드로 무손실 자동 동기화 & 공유',
        savedHours: '상시 안전 보관',
      },
    ],
    primaryTools: ['Imagen 3 UHD', 'Veo 2 Cinematic Video', 'Google One 5TB'],
  },
];

export const FAQS = [
  {
    question: 'Google AI Pro 요금제의 5TB 스토리지는 가족과 공유할 수 있나요?',
    answer:
      '네, Google One의 가족 공유 기능을 통해 추가 요금 없이 최대 5명의 가족 구성원과 5TB 대용량 저장공간을 나눌 수 있습니다. 각 가족 구성원의 파일, 사진, 문서는 완전히 비공개로 분리되므로 프라이버시가 안전하게 보호됩니다.',
  },
  {
    question: '1개월 무료 체험 중 언제든 취소할 수 있나요? 위약금이 있나요?',
    answer:
      '위약금이나 숨겨진 수수료는 전혀 없습니다. 1개월 무료 체험 기간 중 언제든지 Google Play 또는 구글 결제 센터에서 클릭 한 번으로 구독을 해지할 수 있으며, 해지하더라도 1개월 무료 체험 기간이 끝날 때까지 모든 Pro 혜택을 온전히 누리실 수 있습니다.',
  },
  {
    question: 'Gmail, Google Docs 안에서 AI를 쓰려면 별도 프로그램을 깔아야 하나요?',
    answer:
      '아닙니다! Google AI Pro를 구독하면 웹 브라우저나 스마트폰의 기존 Gmail, Docs, Slides, Sheets 앱 화면 우측에 Gemini 사이드패널과 "Help me write" 버튼이 자동으로 활성화됩니다. 별도의 플러그인이나 복잡한 설치 과정 없이 즉시 사용하실 수 있습니다.',
  },
  {
    question: 'NotebookLM Pro와 기존 무료 버전의 구체적인 차이는 무엇인가요?',
    answer:
      '무료 버전 대비 소스 업로드 한도가 50개에서 300개로 대폭 확장되며, 처리할 수 있는 단어 수와 PDF 페이지 한도가 5배 이상 늘어납니다. 또한 인기 기능인 "오디오 개요(Audio Overview)" 팟캐스트 생성 한도가 넉넉해지며 고음질 음성과 심층 팩트체킹 모델이 적용됩니다.',
  },
  {
    question: '대학생이나 연구원을 위한 특별 혜택이나 학생 할인이 있나요?',
    answer:
      'Google AI Pro의 1개월 무료 체험을 통해 방대한 논문 분석과 과제 제출을 우선 경험해보실 수 있으며, 구글 포 에듀케이션(Google for Education) 제휴 대학 계정의 경우 캠퍼스 라이선스 혜택이 적용될 수 있습니다. 또한 연간 결제 시 20% 할인(월 ₩23,200)이 상시 제공됩니다.',
  },
  {
    question: 'Jules 코딩 에이전트와 Colab 200 Compute Units는 어떻게 제공되나요?',
    answer:
      'Google AI Ultra 요금제(또는 Pro 플랜의 개발자 번들)에서 활성화되며, 별도의 환경 구성 없이 웹 브라우저 기반의 Google Colab에서 즉시 A100/V100 GPU 컴퓨팅 자원을 할당받아 딥러닝 학습과 대규모 데이터 분석을 실행하실 수 있습니다.',
  },
];
