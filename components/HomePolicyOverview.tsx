import Link from "next/link";
import { companies } from "@/lib/data";
import { dashboardOverview } from "@/lib/policy-dashboard";
import styles from "@/app/Home.module.css";

const overview = dashboardOverview(companies);
const copy = {
  ko: {
    heading: "디지털 유산 정책 현황",
    labels: ["안내 서비스", "유족 계정 삭제 요청 지원", "추모 계정·프로필 지원"],
    link: "회사별 정책 비교하기",
  },
  en: {
    heading: "Digital legacy policies at a glance",
    labels: ["Published service guides", "Family account deletion requests", "Memorial accounts / profiles"],
    link: "Compare service policies",
  },
};

export default function HomePolicyOverview({ locale = "ko" }: { locale?: "ko" | "en" }) {
  const t = copy[locale];
  const metrics = [overview.total, overview.deceasedDeletion, overview.memorial];
  return (
    <section className={styles.policyOverview} aria-labelledby="home-policy-heading">
      <div className={styles.narrow}>
        <h2 id="home-policy-heading">{t.heading}</h2>
        <dl className={styles.policyMetrics}>
          {metrics.map((value, index) => (
            <div key={t.labels[index]}>
              <dt>{t.labels[index]}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link href={locale === "en" ? "/en/compare" : "/compare"} className={styles.policyOverviewLink}>
          {t.link} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
