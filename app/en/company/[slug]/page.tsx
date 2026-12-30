import { notFound, redirect } from "next/navigation";
import styles from "@/components/CompanySummary.module.css";
import type { Metadata } from "next";
import { CompanyGuidePage } from "@/components/CompanyPolicyOverview";
import EnglishGoogleAccountFlow from "@/components/EnglishGoogleAccountFlow";
import EnglishAppleAccountFlow from "@/components/EnglishAppleAccountFlow";
import EnglishNaverAccountFlow from "@/components/EnglishNaverAccountFlow";
import EnglishCompanyAccountFlow from "@/components/EnglishCompanyAccountFlow";
import { companies } from "@/lib/data";
import { companyEnglish } from "@/lib/company-en";
import { companyMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = slug === "facebook" ? "meta" : slug;
  const company = companies.find((item) => item.slug === canonicalSlug);
  if (!company) return { robots: { index: false, follow: false } };
  const english = companyEnglish[canonicalSlug];
  const description = english?.description ?? company.policyDescription ?? company.summary;
  return companyMetadata("en", canonicalSlug, description);
}

export default async function EnglishCompanyPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const requestedAudience = query.audience;
  const preferredAudience = query.topics === "mine" || query.topics === "deceased" ? query.topics : null;
  const initialAudience = requestedAudience === "mine" || requestedAudience === "deceased" ? requestedAudience : null;
  if (slug === "facebook") redirect("/en/company/meta");
  const company = companies.find((item) => item.slug === slug);
  if (!company) notFound();

  if (slug === "google") {
    return (
      <main className={styles.companyPage}>
        <div className="container">
          <CompanyGuidePage preferredAudience={preferredAudience} company={company} locale="en">
            <EnglishGoogleAccountFlow initialAudience={initialAudience} />
          </CompanyGuidePage>
        </div>
      </main>
    );
  }

  if (slug === "apple") {
    return (
      <main className={styles.companyPage}>
        <div className="container">
          <CompanyGuidePage preferredAudience={preferredAudience} company={company} locale="en">
            <EnglishAppleAccountFlow initialAudience={initialAudience} />
          </CompanyGuidePage>
        </div>
      </main>
    );
  }

  if (slug === "naver") {
    return (
      <main className={styles.companyPage}>
        <div className="container">
          <CompanyGuidePage preferredAudience={preferredAudience} company={company} locale="en">
            <EnglishNaverAccountFlow initialAudience={initialAudience} />
          </CompanyGuidePage>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.companyPage}>
      <div className="container">
        <CompanyGuidePage preferredAudience={preferredAudience} company={company} locale="en">
            <EnglishCompanyAccountFlow initialAudience={initialAudience} company={company} />
          </CompanyGuidePage>
      </div>
    </main>
  );
}

