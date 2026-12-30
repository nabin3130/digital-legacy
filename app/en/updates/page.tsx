import type { Metadata } from "next";
import PolicyUpdatesTable from "@/components/PolicyUpdatesTable";
import { policyUpdates } from "@/lib/policy-updates";
import { pageMetadata } from "@/lib/seo";
import styles from "@/app/PolicyPages.module.css";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  koPath: "/updates",
  title: "Policy updates",
  description: "Records of company digital legacy policy checks and changes to how Logout operates.",
});

export default function EnglishUpdatesPage() {
  return (
    <main className={`${styles.page} ${styles.updatesPage}`}>
      <div className="container">
        <header className={`${styles.header} ${styles.updatesHeader}`}>

          <h1>Policy Updates</h1>
          <p>
            Policy reviews and changes. Select an update to read the details.
          </p>
        </header>

        <PolicyUpdatesTable updates={policyUpdates} locale="en" />
      
      </div>
    </main>
  );
}

