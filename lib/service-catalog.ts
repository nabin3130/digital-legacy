import { addedCatalog } from "./new-company-content";
import { matchesServiceQuery } from "./hangul-search";
import { kisoMembers } from "./kiso-members";
import type { Goal, Support } from "./scenario-rules";

export type ServiceLocale = "ko" | "en";
export const serviceCategories = [
  { id: "portal", label: { ko: "포털", en: "Portals" } },
  { id: "messenger", label: { ko: "메신저", en: "Messaging" } },
  { id: "social", label: { ko: "SNS", en: "Social media" } },
  { id: "cloud", label: { ko: "클라우드", en: "Cloud storage" } },
  { id: "devices", label: { ko: "기기·계정", en: "Devices & accounts" } },
  { id: "community", label: { ko: "커뮤니티", en: "Communities" } },
  { id: "marketplace", label: { ko: "중고거래·쇼핑", en: "Shopping & marketplaces" } },
  { id: "content", label: { ko: "디지털 콘텐츠", en: "Digital content" } },
  { id: "ai", label: { ko: "AI", en: "AI" } },
  { id: "other", label: { ko: "기타", en: "Other" } },
] as const;
export type ServiceCategory = typeof serviceCategories[number]["id"];
export type ServiceFilter = "all" | ServiceCategory;
type Localized = Record<ServiceLocale, string>;
type CatalogEntry = {
  slug: string;
  logo: string;
  categories: readonly ServiceCategory[];
  keywords: readonly string[];
  name: Localized;
  records: Localized;
  summary: Localized;
  support: Record<Goal, Support>;
  ownSupport?: Record<Goal, Support>;
};

// Single editorial directory for both languages and the home search.
// Categories are browsing tags, not claims of policy support. Keep policy data unchanged.
const catalog: readonly CatalogEntry[] = [
  {"slug":"kakao","logo":"/logos/kakao.webp","categories":["messenger"],"keywords":["카카오","kakao","카카오톡","kakaotalk","Kakao Talk"],"name":{"ko":"카카오","en":"Kakao"},"records":{"ko":"카카오톡과 카카오 서비스","en":"KakaoTalk and Kakao services"},"summary":{"ko":"계정 해지, 데이터 요청, 추모 프로필 안내","en":"Account deletion, data request, and memorial profile guide"},"support":{"delete":"지원","download":"조건부 지원","memorial":"지원"}},
  {"slug":"naver","logo":"/logos/naver.svg","categories":["portal","cloud"],"keywords":["네이버","naver","블로그","mybox","blog","마이박스","네이버 메일","Naver Mail"],"name":{"ko":"네이버","en":"Naver"},"records":{"ko":"블로그, 메일, 마이박스","en":"Blog, Mail, MYBOX"},"summary":{"ko":"회원 탈퇴와 데이터 백업 절차 안내","en":"Delete an account or request a copy of public content"},"support":{"delete":"지원","download":"조건부 지원","memorial":"지원하지 않음"}},
  {"slug":"samsung","logo":"/logos/samsung.svg","categories":["devices","cloud"],"keywords":["삼성","samsung","갤럭시","galaxy","cloud","삼성 클라우드","Samsung Cloud"],"name":{"ko":"삼성","en":"Samsung"},"records":{"ko":"삼성 클라우드, 연락처, 노트","en":"Samsung Cloud, Contacts, Notes"},"summary":{"ko":"삼성 계정과 기기 데이터 정리 안내","en":"Manage a Samsung Account and data stored on Galaxy devices"},"support":{"delete":"확인 필요","download":"조건부 지원","memorial":"지원하지 않음"}},
  {"slug":"google","logo":"/logos/google.svg","categories":["portal","cloud"],"keywords":["구글","google","지메일","gmail","유튜브","youtube","Google Photos","Google Drive","구글 포토","구글 드라이브","YouTube"],"name":{"ko":"구글","en":"Google"},"records":{"ko":"구글 포토, 지메일, 드라이브","en":"Google Photos, Gmail, Drive"},"summary":{"ko":"계정 삭제, 데이터 다운로드, 사후 계정 관리","en":"Download data, delete an account, or plan with Inactive Account Manager"},"support":{"delete":"지원","download":"조건부 지원","memorial":"지원하지 않음"}},
  {"slug":"apple","logo":"/logos/apple.svg","categories":["devices","cloud"],"keywords":["애플","apple","아이클라우드","icloud","iphone","아이폰","iPhone","아이클라우드 드라이브","iCloud Drive"],"name":{"ko":"애플","en":"Apple"},"records":{"ko":"아이클라우드 사진과 파일","en":"iCloud Photos and Files"},"summary":{"ko":"애플 계정과 아이클라우드 데이터 정리 안내","en":"Manage an Apple Account, iCloud data, and Legacy Contact access"},"support":{"delete":"지원","download":"조건부 지원","memorial":"지원하지 않음"}},
  {"slug":"meta","logo":"/logos/meta.svg","categories":["social","messenger"],"keywords":["메타","meta","페이스북","facebook","messenger","Facebook","페이스북 메신저"],"name":{"ko":"메타","en":"Meta"},"records":{"ko":"페이스북 게시물, 사진, 메시지","en":"Facebook Posts, Photos, Messages"},"summary":{"ko":"페이스북 계정 삭제와 추모 계정 안내","en":"Delete or memorialize a Facebook account"},"support":{"delete":"지원","download":"조건부 지원","memorial":"지원"}},
  {"slug":"instagram","logo":"/logos/instagram.webp","categories":["social"],"keywords":["인스타그램","instagram","인스타","threads","insta"],"name":{"ko":"인스타그램","en":"Instagram"},"records":{"ko":"사진, 동영상, 댓글, 계정 정보","en":"Photos, Videos, Comments, Profile"},"summary":{"ko":"계정 삭제, 데이터 다운로드, 추모 계정 안내","en":"Download data, delete an account, or memorialize a profile"},"support":{"delete":"지원","download":"조건부 지원","memorial":"지원"}},
  {"slug":"x","logo":"/logos/x.svg","categories":["social"],"keywords":["x","트위터","twitter","엑스"],"name":{"ko":"엑스","en":"X"},"records":{"ko":"게시물, 미디어, 계정 정보","en":"Posts, Media, Account Data"},"summary":{"ko":"계정 비활성화와 삭제 절차 안내","en":"Account deactivation and deletion procedures"},"support":{"delete":"지원","download":"지원","memorial":"지원하지 않음"}},
  ...addedCatalog as CatalogEntry[],
];

export function getServices(locale: ServiceLocale) {
  return catalog.map(service => ({
    ...service,
    name: service.name[locale],
    records: service.records[locale],
    summary: service.summary[locale],
  }));
}

export function getActiveCategories(services: readonly { categories: readonly ServiceCategory[] }[] = catalog) {
  return serviceCategories.filter(category => services.some(service => service.categories.includes(category.id)));
}

/** Research entries don't enter the guided workflow until an official guide is verified. */
export function getDirectoryServices(locale: ServiceLocale) {
  const published = getServices(locale).map(service => ({ ...service, availability: "published" as const }));
  const known = new Set(published.map(service => service.slug));
  const pending = kisoMembers.filter(member => !known.has(member.slug)).map(member => ({
    slug: member.slug,
    name: member.name[locale],
    categories: [member.category],
    keywords: member.keywords,
    availability: "research" as const,
    website: member.website,
  }));
  return [...published, ...pending];
}

export function filterServices<T extends { keywords: readonly string[]; categories: readonly ServiceCategory[] }>(
  services: readonly T[], query: string, category: ServiceFilter = "all",
): T[] {
  return services.filter(service =>
    (category === "all" || service.categories.includes(category)) &&
    matchesServiceQuery(query, service.keywords),
  );
}

/** Sort a copy so the directory is easy to scan without changing the canonical catalog. */
export function sortDirectoryServices<T extends { name: string }>(services: readonly T[], locale: ServiceLocale): T[] {
  const collator = new Intl.Collator(locale === "ko" ? "ko-KR" : "en", { sensitivity: "base", numeric: true });
  return [...services].sort((a, b) => collator.compare(a.name, b.name));
}

/** Facets describe all query matches, not just the currently selected category or page. */
export function getDirectorySearchResults<T extends { keywords: readonly string[]; categories: readonly ServiceCategory[] }>(
  services: readonly T[], query: string, category: ServiceFilter = "all",
) {
  const matches = filterServices(services, query);
  const counts = new Map<ServiceCategory, number>();
  for (const service of matches) {
    for (const id of new Set(service.categories)) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const categories = serviceCategories.flatMap(item => {
    const count = counts.get(item.id) ?? 0;
    return count > 0 ? [{ ...item, count }] : [];
  });
  const activeCategory = category === "all" || counts.has(category) ? category : "all";
  const filtered = activeCategory === "all" ? matches : matches.filter(service => service.categories.includes(activeCategory));
  return { total: matches.length, categories, activeCategory, filtered };
}

export const DIRECTORY_BATCH_SIZE = 24;


export function serviceSupport(service: { support: Record<Goal, Support>; ownSupport?: Record<Goal, Support> }, goal: Goal, audience: string | null) {
  return audience === "mine" ? service.ownSupport?.[goal] ?? service.support[goal] : service.support[goal];
}
