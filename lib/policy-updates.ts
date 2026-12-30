export type PolicyUpdate = {
  date: string;
  category: {
    ko: string;
    en: string;
  };
  title: {
    ko: string;
    en: string;
  };
  summary: {
    ko: string;
    en: string;
  };
};

export const policyUpdates: PolicyUpdate[] = [
  {
    date: "2026-12-30",
    category: { ko: "서비스 안내", en: "Service guides" },
    title: { ko: "서비스 5개 추가 및 홈 안내 개선", en: "Five new service guides and a simpler home" },
    summary: { ko: "마이크로소프트, 틱톡, 스냅챗, 노션, 디시인사이드의 공식 안내를 정리했습니다. 국내 유산 기능 및 유족 요청 절차가 확인되지 않은 항목은 확인 필요로 표시합니다. 홈에서 상황별 안내를 먼저 선택할 수 있습니다.", en: "Added Microsoft, TikTok, Snapchat, Notion, and DC Inside guidance. Unverified Korean legacy features and family request procedures are clearly marked. The home page now prioritizes choosing your situation." },
  },
  {
    date: "2026-12-28",
    category: { ko: "운영 정책", en: "Policy" },
    title: {
      ko: "8개 플랫폼 공식 정책 재점검 및 안내 보완",
      en: "Official policy review and guide updates for eight platforms",
    },
    summary: {
      ko: "네이버의 본인 콘텐츠 백업과 유족 요청의 차이, 페이스북 기본·추가 프로필의 사후 처리, 인스타그램 기념 계정 관리자 권한, 애플 사망자 계정 삭제 시 신청자 계정 요건, 삼성 장기 미사용 정책, 카카오 환불 시 통장 사본 요건을 보완했습니다. 삼성의 10월 28일자 약관과 X·구글의 핵심 사후 처리 안내도 확인했습니다. 이번 기록은 확인일이며 모든 항목이 새로 개정된 정책이라는 의미는 아닙니다.",
      en: "Clarified Naver’s own-account export versus family requests, Facebook’s main and additional profiles, Instagram legacy-contact permissions, Apple’s account requirement for deceased-account deletion, Samsung’s inactivity rules, and Kakao’s bankbook copy requirement for refunds. We also checked Samsung’s October 28 terms and core X and Google post-death guidance. This is a review date, not a claim that every policy was newly amended.",
    },
  },
  {
    date: "2026-10-25",
    category: { ko: "개인정보", en: "Privacy" },
    title: {
      ko: "문의 저장을 Supabase로 연동",
      en: "Contact inquiries can be stored in Supabase",
    },
    summary: {
      ko: "Supabase가 설정된 경우 문의 이메일과 내용을 운영자만 볼 수 있는 테이블에 저장합니다. 안내 진행 기록은 계속 기기에만 남고, 계정 정보와 증빙서류는 수집하지 않습니다. Supabase가 없으면 기존처럼 이메일로 전달됩니다.",
      en: "When Supabase is configured, contact emails and messages are stored in a table only the operator can read. Guide progress stays on the device, and account data or identity documents are not collected. Without Supabase, inquiries are still delivered by email.",
    },
  },
  {
    date: "2026-10-25",
    category: { ko: "운영 정책", en: "Policy" },
    title: {
      ko: "공식 정책 링크 재확인",
      en: "Official policy links reviewed",
    },
    summary: {
      ko: "카카오 추모 프로필·디지털 유산 도움말, 삼성 디지털 유산의 신청 기한과 접근 코드 요건, 인스타그램 기념 계정 관리자 안내를 현재 공식 페이지에 맞췄습니다. 애플, 구글, 페이스북, 네이버의 기존 핵심 링크는 열리며 내용이 맞는지 확인했습니다. X 도움말은 자동 조회가 거절되어 주소를 바꾸지 않았습니다.",
      en: "Updated Kakao memorial-profile and digital-legacy articles, Samsung’s one-year request window and access-code requirement, and Instagram legacy-contact guidance to the current official pages. Core Apple, Google, Facebook, and Naver links still open and match those pages. X Help rejected automated checks, so those URLs were left unchanged.",
    },
  },
  {
    date: "2026-08-23",
    category: { ko: "기능", en: "Feature" },
    title: {
      ko: "글로벌 영문 버전 1:1 완벽 동기화 및 인터랙티브 가이드 출시",
      en: "English version complete feature parity and interactive guide release",
    },
    summary: {
      ko: "한국어 최신 4단계 상황별 안내 시스템과 동일하게 8개 주요 플랫폼의 인터랙티브 가이드, 체크리스트, 공식 링크를 포함한 전면 영문 지원을 개시했습니다.",
      en: "Released full English parity including the 4-step situation guide, Google Inactive Account Manager, Apple Legacy Contact, Naver public post backup, and full company flows.",
    },
  },
  {
    date: "2026-08-22",
    category: { ko: "운영 정책", en: "Policy" },
    title: {
      ko: "주요 8개 플랫폼 디지털 유산 정책 종합 검증 및 개인정보처리방침 공개",
      en: "Comprehensive verification of 8 major platform digital legacy terms & privacy policy release",
    },
    summary: {
      ko: "구글, 애플, 메타, 인스타그램, 삼성, 네이버, 카카오, X의 공식 약관 및 신청 경로를 검증하고, 이용자 데이터 처리 기준과 권리를 명확히 안내했습니다.",
      en: "Verified official terms, required documents, and request paths for Apple, Google, Meta, Instagram, Samsung, Naver, Kakao, and X while defining clear user data protection standards.",
    },
  },
  {
    date: "2026-08-20",
    category: { ko: "서비스", en: "Service" },
    title: {
      ko: "로그아웃 디지털 유산 내비게이션 서비스 런칭",
      en: "Launched Logout digital legacy navigation service",
    },
    summary: {
      ko: "생전 계정 준비부터 사후 데이터 다운로드, 계정 삭제, 추모 프로필 전환까지 흩어진 디지털 유산 정책을 한곳에서 쉽게 안내합니다.",
      en: "Published step-by-step guides for posthumous account handling, required document preparations, and memorial profile conversions.",
    },
  },
];

