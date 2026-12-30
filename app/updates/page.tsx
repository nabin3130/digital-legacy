import type { Metadata } from "next";
import PolicyUpdatesTable from "@/components/PolicyUpdatesTable";
import { policyUpdates } from "@/lib/policy-updates";
import { pageMetadata } from "@/lib/seo";
import styles from "../PolicyPages.module.css";

export const metadata: Metadata = pageMetadata({
  locale: "ko",
  koPath: "/updates",
  title: "정책 업데이트",
  description: "회사별 디지털 유산 정책 확인과 로그아웃 운영 정책의 변경 내역입니다.",
});

export default function UpdatesPage() {
  return (
    <main className={`${styles.page} ${styles.updatesPage}`}>
      <div className="container">
        <header className={`${styles.header} ${styles.updatesHeader}`}>

          <h1>정책 업데이트</h1>
          <p>회사별 정책 확인 및 변경 내역입니다. 항목을 선택하면 상세 내용을 볼 수 있어요.</p>
        </header>
        <PolicyUpdatesTable updates={policyUpdates} locale="ko" />
      
      </div>
    </main>
  );
}
