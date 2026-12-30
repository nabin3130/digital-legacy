import Link from "next/link";
import { companies } from "@/lib/data";
import { getServices, type ServiceLocale } from "@/lib/service-catalog";
import { dashboardRows, dashboardCounts, dashboardKeys, legacyKeys, statuses, type DashboardKey } from "@/lib/policy-dashboard";
import styles from "@/app/compare/Dashboard.module.css";

const copy = {
  ko: {
    title:"디지털 유산 정책 비교", back:"회사별 안내", intro:"등록된 서비스의 정책에서 어떤 기능을 지원하는지 한눈에 비교하세요.",
    scope:(n:number)=>`공개된 안내 ${n}개 서비스 기준 · 한국 사용자 대상 · 조사 중 서비스 제외`,
    common:"공통적으로 제공하는 기능", own:"본인 계정 관리", breadth:"회사별 디지털 유산 지원 범위",
    matrix:"서비스별 상세 비교", count:"확인된 지원", service:"서비스", scroll:"표를 가로로 밀어 모든 항목을 확인할 수 있어요.",
    caveat:"지원·조건부 지원을 각각 1개로 계산합니다. 정책의 품질이나 신청 승인 가능성을 평가한 순위가 아닙니다. 0개는 지원이 없다는 뜻이 아닙니다.",
    method:"고인의 계정 정리와 본인의 데이터 백업은 별개입니다. 지원은 신청 경로가 안내된 경우이며, 조건부 지원은 접근 키·사전 동의·공개 자료 등 제한이 있는 경우입니다. 확인 필요는 공개된 안내에서 해당 기능을 확인하지 못한 경우입니다.",
    special:"디시인사이드는 유족의 고인 게시물 접근배제 요청을 안내합니다. 계정 삭제나 기록 제공과는 다른 제도라 위 4개 항목 집계에서 제외합니다.",
    note:"각 서비스 이름을 클릭하면 공식 출처와 신청 절차를 확인할 수 있습니다. 정책은 변경될 수 있으므로 신청 전에 공식 안내를 확인하세요.",
    labels:{planning:"생전 사후관리 설정",deceasedDeletion:"유족 계정 삭제·종료 요청",memorial:"추모 계정·프로필",records:"유족·지정인 기록 제공",ownBackup:"본인 데이터 백업",legal:"법적 요청 경로"},
    status:{yes:"지원",partial:"조건부",no:"미지원",unknown:"확인 필요"},
  },
  en: {
    title:"Digital legacy policy comparison", back:"Company guides", intro:"Compare the features documented in published service guides.",
    scope:(n:number)=>`${n} published service guides · Korea-focused · Services under review excluded`,
    common:"Commonly available features", own:"Your own account", breadth:"Digital legacy support by service",
    matrix:"Detailed service comparison", count:"Confirmed support", service:"Service", scroll:"Scroll the table horizontally to see every feature.",
    caveat:"Supported and conditional routes each count as one feature. This is not a quality ranking or an estimate of approval likelihood. Zero does not mean no support exists.",
    method:"Managing a deceased person's account is different from backing up your own. Supported means a documented request route; conditional means limits such as an access key, prior consent or public content. Not verified means the published guide does not confirm the feature.",
    special:"DC Inside documents a family request to restrict access to a deceased person's posts. This is different from account deletion or data disclosure and is excluded from the four-feature count.",
    note:"Select a service for the official sources and request steps. Policies can change; check the official instructions before submitting any request.",
    labels:{planning:"Plan before death",deceasedDeletion:"Family deletion / closure request",memorial:"Memorial account / profile",records:"Records for family / designee",ownBackup:"Own-data backup",legal:"Formal legal request"},
    status:{yes:"Supported",partial:"Conditional",no:"Not supported",unknown:"Not verified"},
  },
};

export default function PolicyDashboard({locale}:{locale:ServiceLocale}) {
  const t=copy[locale], prefix=locale==="en"?"/en":"";
  const rows=dashboardRows(companies), services=getServices(locale);
  const name=(slug:string,fallback:string)=>services.find(s=>s.slug===slug)?.name ?? fallback;
  const total=rows.length;
  function FeatureBar({feature}:{feature:DashboardKey}) {
    const counts=dashboardCounts(rows,feature);
    return <div className={styles.feature}>
      <div className={styles.featureTitle}><span>{t.labels[feature]}</span><strong>{counts.yes+counts.partial}/{total}</strong></div>
      <div className={styles.bar} role="img" aria-label={statuses.map(status=>`${t.status[status]}: ${counts[status]}`).join(", ")}>
        {statuses.filter(status=>counts[status]>0).map(status=><span key={status} className={styles[status]} style={{flex:counts[status]}} title={`${t.status[status]}: ${counts[status]}`}>{counts[status]}</span>)}
      </div>
    </div>;
  }
  return <main className={styles.page}>
    <div className="container">
      <header className={styles.heading}>
        <Link className={styles.back} href={prefix+"/services"}>← {t.back}</Link>
        <h1>{t.title}</h1><p>{t.intro}</p>
        <p className={styles.scope}>{t.scope(total)}</p>
      </header>
      <div className={styles.legend}>{statuses.map(status=><span key={status}><i className={styles[status]} aria-hidden="true"/>{t.status[status]}</span>)}</div>
      <div className={styles.charts}>
        <section className={styles.panel} aria-labelledby="common-features"><h2 id="common-features">{t.common}</h2>
          {legacyKeys.map(feature=><FeatureBar key={feature} feature={feature}/>)}
          <h3>{t.own}</h3><FeatureBar feature="ownBackup"/>
        </section>
        <section className={styles.panel} aria-labelledby="support-breadth"><h2 id="support-breadth">{t.breadth}</h2>
          <div className={styles.ranking}>
            {rows.map(({company,values,confirmed})=><Link key={company.slug} className={styles.rankRow} href={prefix+"/company/"+company.slug}>
              <span>{name(company.slug,company.company)}</span>
              <span className={styles.rankTrack} aria-hidden="true">{statuses.flatMap(status=>legacyKeys.filter(key=>values[key]===status).map(key=><i key={key} className={styles[status]}/>))}</span>
              <strong aria-label={t.count+" "+confirmed+" / "+legacyKeys.length}>{confirmed}/{legacyKeys.length}</strong>
            </Link>)}
          </div><p className={styles.small}>{t.caveat}</p>
        </section>
      </div>
      <section className={styles.matrix} aria-labelledby="matrix-title"><h2 id="matrix-title">{t.matrix}</h2>
        <p className={styles.scrollHint}>{t.scroll}</p>
        <div className={styles.tableWrap} role="region" tabIndex={0} aria-label={t.matrix}><table>
          <thead><tr><th scope="col">{t.service}</th>{dashboardKeys.map(key=><th scope="col" key={key}>{t.labels[key]}</th>)}</tr></thead>
          <tbody>{rows.map(({company,values})=><tr key={company.slug}><th scope="row"><Link href={prefix+"/company/"+company.slug}>{name(company.slug,company.company)}</Link></th>{dashboardKeys.map(key=><td key={key}><span className={`${styles.pill} ${styles[values[key]]}`}>{t.status[values[key]]}</span></td>)}</tr>)}</tbody>
        </table></div>
        <p className={styles.small}>{t.method}</p><p className={styles.small}>{t.special}</p><p className={styles.small}>{t.note}</p>
      </section>
    </div>
  </main>;
}
