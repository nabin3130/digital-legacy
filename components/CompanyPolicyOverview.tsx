import type { CompanyPolicy } from "@/lib/types";
import type { ReactNode } from "react";
import { CompanyGuidePresentation, type GuideAudience } from "./CompanyGuideShell";
import Link from "next/link";
import styles from "./CompanySummary.module.css";
import { companyEnglish } from "@/lib/company-en";

const logos: Record<string, string> = {
  apple: "/logos/apple.svg",
  google: "/logos/google.svg",
  meta: "/logos/meta.svg",
  instagram: "/logos/instagram.webp",
  samsung: "/logos/samsung.svg",
  naver: "/logos/naver.svg",
  kakao: "/logos/kakao.webp",
  x: "/logos/x.svg",
  dcinside: "/logos/dcinside.png",
  notion: "/logos/notion.svg",
  snapchat: "/logos/snapchat.svg",
  tiktok: "/logos/tiktok.png",
  microsoft: "/logos/microsoft.png",
};

const displayNames: Record<string, string> = {
  apple: "애플",
  google: "구글",
  meta: "메타",
  instagram: "인스타그램",
  samsung: "삼성",
  naver: "네이버",
  kakao: "카카오",
  x: "엑스",
  dcinside: "디시인사이드",
  notion: "노션",
  snapchat: "스냅챗",
  tiktok: "틱톡",
  microsoft: "마이크로소프트",
};

const koreanProducts:Record<string,string>={Gmail:"지메일",YouTube:"유튜브","Google Photos":"구글 포토","Google Drive":"구글 드라이브","Google Calendar":"구글 캘린더",iCloud:"아이클라우드",Photos:"사진",Notes:"메모",Mail:"메일","iCloud Drive":"아이클라우드 드라이브",Facebook:"페이스북",Messenger:"메신저",Instagram:"인스타그램","Instagram Direct":"인스타그램 다이렉트","Samsung Account":"삼성 계정","Samsung Cloud":"삼성 클라우드","Samsung Notes":"삼성 노트",Calendar:"캘린더","Voice Recorder":"음성 녹음","Kakao Account":"카카오 계정","KakaoTalk":"카카오톡","KakaoStory":"카카오스토리",Daum:"다음","Brunch Story":"브런치스토리",Posts:"게시물",Media:"미디어","Direct Messages":"쪽지",Spaces:"스페이스"};
function koreanize(text:string){return text.replaceAll("Google","구글").replaceAll("Apple","애플").replaceAll("Samsung","삼성").replaceAll("Facebook","페이스북").replaceAll("Instagram","인스타그램").replaceAll("iCloud","아이클라우드")}

export default function CompanyPolicyOverview({ company, locale = "ko", variant = "overview" }: { company: CompanyPolicy; locale?: "ko" | "en"; variant?: "overview" | "identity" | "source" }) {
  const english = companyEnglish[company.slug];
  const isEnglish = locale === "en";
  const displayName = isEnglish ? (english?.name ?? company.company) : (displayNames[company.slug] ?? company.company);
  const policyTitle = isEnglish ? (english?.policyTitle ?? company.policyTitle) : company.policyTitle;
  const policySubtitle = isEnglish ? english?.policySubtitle : undefined;
  const description = isEnglish ? (english?.description ?? company.summary) : koreanize(company.policyDescription || company.summary);
  const button = isEnglish ? "View official instructions" : "공식 안내 확인하기";
  const policyLink = isEnglish ? (english?.policyLink ?? company.policyLink) : company.policyLink;
  const services = isEnglish ? (english?.services ?? company.services) : company.services.map(service=>koreanProducts[service]??koreanize(service));

  const officialLink = policyLink ? (<a className={styles.policyLink} href={policyLink} target="_blank" rel="noopener noreferrer" aria-label={`${button} ${isEnglish ? "(opens in a new tab)" : "(새 창)"}`}>{button}</a>) : null;
  const trustMeta = (<div className={styles.trustMeta}><span>{isEnglish ? "Official sources" : "공식 출처 기준"}</span><span>{isEnglish ? "Last checked" : "마지막 확인"} {company.lastUpdated.replaceAll("-", ".")}</span><Link href={`${isEnglish ? "/en/contact" : "/contact"}?subject=${encodeURIComponent(isEnglish ? `${displayName} policy link report` : `${displayName} 정책 링크 제보`)}`}>{isEnglish ? "Report a broken link" : "잘못된 링크 알리기"}</Link></div>);
  const roleNote = (<p className={styles.roleNote}>{isEnglish ? "Logout explains the process; applications and decisions are handled by the company’s official website." : "로그아웃은 절차를 이해하기 쉽게 안내하며, 실제 신청과 결정은 각 회사의 공식 사이트에서 진행합니다."}</p>);
  const coveredServices = (<div className={styles.services} aria-label={`${displayName} ${isEnglish ? "services" : "적용 서비스"}`}>
          <strong>{isEnglish ? "Covered services" : "적용 서비스"}</strong>
          <ul>{services.map((service) => <li key={service}>{service}</li>)}</ul>
        </div>);

  if (variant === "identity") return (
    <div className={styles.compactIdentity}>
      <Link href={isEnglish ? "/en/services" : "/services"}>{isEnglish ? "Company guides" : "회사별 안내"}</Link>
      <span aria-hidden="true">›</span>
      {logos[company.slug] && <img src={logos[company.slug]} alt="" width="24" height="24" />}
      <h1 id="company-policy-title">{displayName}</h1>
    </div>
  );

  if (variant === "source") return (
    <footer className={styles.sourceFooter}>
      {trustMeta}
      {roleNote}
      <details>
        <summary>{isEnglish ? "Company policy and covered services" : "기업 정책 및 적용 서비스"}</summary>
        <p className={styles.policyName}>{policyTitle}{policySubtitle ? ` · ${policySubtitle}` : ""}</p>
        <p className={styles.description}>{description}</p>
        {officialLink}
        {coveredServices}
      </details>
    </footer>
  );

  return (
    <section id="company-overview" className={styles.summary} aria-labelledby="company-policy-title">
      <p className={styles.breadcrumb}>{isEnglish ? <Link href="/en/services">Company guides</Link> : <Link href="/services">회사별 디지털 유산 안내</Link>}　›　{displayName}</p>
      <div className={styles.content}>
        <div>
          <div className={styles.identity}>
            {logos[company.slug] && <img src={logos[company.slug]} alt="" width="40" height="40" />}
            <div>
              <h1 id="company-policy-title">{displayName}</h1>
              <p className={styles.policyName}>{policyTitle}{policySubtitle ? ` · ${policySubtitle}` : ""}</p>
            </div>
          </div>
          <p className={styles.description}>{description}</p>
          {officialLink}
          {trustMeta}
          {roleNote}
        </div>
        {coveredServices}
      </div>
    </section>
  );
}

/** Pass server-rendered content into the guide so navigation state alone controls its placement. */
export function CompanyGuidePage({ company, locale = "ko", preferredAudience, children }: { company: CompanyPolicy; locale?: "ko" | "en"; preferredAudience?: GuideAudience | null; children: ReactNode }) {
  return <CompanyGuidePresentation
    preferredAudience={preferredAudience}
    overview={<CompanyPolicyOverview company={company} locale={locale} />}
    identity={<CompanyPolicyOverview company={company} locale={locale} variant="identity" />}
    source={<CompanyPolicyOverview company={company} locale={locale} variant="source" />}
  >{children}</CompanyGuidePresentation>;
}

