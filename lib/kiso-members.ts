import type { ServiceCategory, ServiceLocale } from "./service-catalog";

/** Membership only, not evidence of a digital-legacy policy or eligibility. */
export const KISO_MEMBER_SOURCE = "https://www.kiso.or.kr/introduce/members";
export const KISO_MEMBERS_CHECKED_AT = "2026-12-30";
type Member = {
  slug: string;
  name: Record<ServiceLocale, string>;
  website: string;
  category: ServiceCategory;
  keywords: readonly string[];
};
export const kisoMembers: readonly Member[] = [
  {
    "slug": "naver",
    "name": {
      "ko": "네이버",
      "en": "Naver"
    },
    "website": "https://www.navercorp.com",
    "category": "portal",
    "keywords": [
      "네이버",
      "Naver",
      "네이버 주식회사"
    ]
  },
  {
    "slug": "kakao",
    "name": {
      "ko": "카카오",
      "en": "Kakao"
    },
    "website": "https://www.kakao.com",
    "category": "messenger",
    "keywords": [
      "카카오",
      "Kakao",
      "카카오톡"
    ]
  },
  {
    "slug": "daum",
    "name": {
      "ko": "다음",
      "en": "Daum"
    },
    "website": "https://daumcorp.com/",
    "category": "portal",
    "keywords": [
      "다음",
      "Daum",
      "주식회사 다음",
      "다음 메일",
      "Daum Mail"
    ]
  },
  {
    "slug": "nate",
    "name": {
      "ko": "네이트",
      "en": "Nate"
    },
    "website": "https://www.natecorp.com",
    "category": "portal",
    "keywords": [
      "네이트",
      "Nate",
      "네이트 커뮤니케이션즈",
      "Nate Communications",
      "네이트 메일"
    ]
  },
  {
    "slug": "naver-webtoon",
    "name": {
      "ko": "네이버 웹툰",
      "en": "NAVER WEBTOON"
    },
    "website": "https://www.webtoonscorp.com",
    "category": "content",
    "keywords": [
      "네이버 웹툰",
      "NAVER WEBTOON",
      "네이버웹툰",
      "웹툰",
      "Webtoon"
    ]
  },
  {
    "slug": "kakao-entertainment",
    "name": {
      "ko": "카카오엔터테인먼트",
      "en": "Kakao Entertainment"
    },
    "website": "https://www.kakaoent.com",
    "category": "content",
    "keywords": [
      "카카오엔터테인먼트",
      "Kakao Entertainment",
      "카카오 엔터테인먼트",
      "카카오엔터",
      "Kakao Ent"
    ]
  },
  {
    "slug": "daangn",
    "name": {
      "ko": "당근",
      "en": "Karrot (Daangn)"
    },
    "website": "https://about.daangn.com/",
    "category": "marketplace",
    "keywords": [
      "당근",
      "Karrot (Daangn)",
      "당근마켓",
      "Daangn",
      "Danggeun Market",
      "Karrot"
    ]
  },
  {
    "slug": "dcinside",
    "name": {
      "ko": "디시인사이드",
      "en": "DC Inside"
    },
    "website": "https://www.dcinside.com/",
    "category": "community",
    "keywords": [
      "디시인사이드",
      "DC Inside",
      "디시",
      "dcinside"
    ]
  },
  {
    "slug": "wrtn",
    "name": {
      "ko": "뤼튼",
      "en": "Wrtn"
    },
    "website": "https://wrtn.io/",
    "category": "ai",
    "keywords": [
      "뤼튼",
      "Wrtn",
      "뤼튼테크놀로지스",
      "Wrtn Technologies"
    ]
  },
  {
    "slug": "ppomppu",
    "name": {
      "ko": "뽐뿌",
      "en": "PPOMPPU"
    },
    "website": "https://www.ppomppu.co.kr",
    "category": "community",
    "keywords": [
      "뽐뿌",
      "PPOMPPU",
      "뽐뿌커뮤니케이션"
    ]
  },
  {
    "slug": "todayhumor",
    "name": {
      "ko": "오늘의유머",
      "en": "Today Humor"
    },
    "website": "https://todayhumor.com",
    "category": "community",
    "keywords": [
      "오늘의유머",
      "Today Humor",
      "오늘의 유머",
      "오유",
      "씨나인",
      "C9"
    ]
  },
  {
    "slug": "clien",
    "name": {
      "ko": "클리앙",
      "en": "CLiEN"
    },
    "website": "https://www.clien.net",
    "category": "community",
    "keywords": [
      "클리앙",
      "CLiEN",
      "씨엘 커뮤니케이션즈",
      "CL Communications"
    ]
  },
  {
    "slug": "est-aid",
    "name": {
      "ko": "이스트에이드",
      "en": "EST AID"
    },
    "website": "https://estaid.ai",
    "category": "portal",
    "keywords": [
      "이스트에이드",
      "EST AID",
      "줌",
      "줌인터넷",
      "ZUM",
      "이스트에이드"
    ]
  },
  {
    "slug": "kt-alpha",
    "name": {
      "ko": "케이티알파",
      "en": "KT alpha"
    },
    "website": "https://www.ktalpha.com",
    "category": "marketplace",
    "keywords": [
      "케이티알파",
      "KT alpha",
      "KT알파",
      "KT alpha"
    ]
  },
  {
    "slug": "inven",
    "name": {
      "ko": "인벤",
      "en": "INVEN"
    },
    "website": "https://www.inven.co.kr",
    "category": "community",
    "keywords": [
      "인벤",
      "INVEN",
      "인벤"
    ]
  },
  {
    "slug": "slrclub",
    "name": {
      "ko": "SLR클럽",
      "en": "SLR Club"
    },
    "website": "https://www.slrclub.com",
    "category": "community",
    "keywords": [
      "SLR클럽",
      "SLR Club",
      "인비전커뮤니티",
      "에스엘알클럽",
      "Envision Community"
    ]
  },
  {
    "slug": "bibimble",
    "name": {
      "ko": "비빔블",
      "en": "bibimble"
    },
    "website": "https://www.bibimble.com",
    "category": "other",
    "keywords": [
      "비빔블",
      "bibimble"
    ]
  },
  {
    "slug": "scatterlab",
    "name": {
      "ko": "스캐터랩",
      "en": "Scatter Lab"
    },
    "website": "https://scatterlab.co.kr",
    "category": "ai",
    "keywords": [
      "스캐터랩",
      "Scatter Lab",
      "스캐터 랩",
      "ScatterLab"
    ]
  },
  {
    "slug": "tunib",
    "name": {
      "ko": "튜닙",
      "en": "TUNiB"
    },
    "website": "https://tunib.ai",
    "category": "ai",
    "keywords": [
      "튜닙",
      "TUNiB"
    ]
  },
  {
    "slug": "simsimi",
    "name": {
      "ko": "심심이",
      "en": "SimSimi"
    },
    "website": "https://www.simsimi.com/",
    "category": "ai",
    "keywords": [
      "심심이",
      "SimSimi"
    ]
  }
];
