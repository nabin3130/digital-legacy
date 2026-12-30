"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useRef, useState } from "react";
import { ChevronIcon, SearchIcon } from "@/components/GuideIcons";
import { useCompositionSearch } from "@/components/useCompositionSearch";
import {
  DIRECTORY_BATCH_SIZE, filterServices, getActiveCategories, getDirectoryServices,
  type ServiceFilter, type ServiceLocale,
} from "@/lib/service-catalog";
import { KISO_MEMBER_SOURCE } from "@/lib/kiso-members";
import styles from "@/app/services/Services.module.css";

const copy = {
  ko: {
    title: "회사별 안내",
    description: "회사 또는 서비스 이름으로 필요한 안내를 찾아보세요.",
    searchLabel: "회사 또는 서비스 검색",
    placeholder: "예: 카카오톡, 네이버, 아이클라우드",
    filterLabel: "서비스 분야",
    all: "전체",
    clear: "검색어 지우기",
    emptyTitle: "등록된 안내를 찾지 못했어요.",
    emptyText: "다른 이름으로 검색하거나 전체 서비스에서 찾아보세요.",
    reset: "전체 서비스 보기",
    action: "안내 보기",
    more: "서비스 더 보기",
    count: (n: number) => `${n}개 서비스`,
    research: "정책 조사 중",
    researchToggle: "조사 중인 서비스 포함",
    researchHelp: "사후 처리 정책을 아직 확인하지 못한 KISO 회원사입니다.",
    source: "KISO 회원사 명단",
    website: "공식 홈페이지",
    remaining: (n: number) => `${n}개 더 보기`,
  },
  en: {
    title: "Company guides",
    description: "Find the guide you need by company or service name.",
    searchLabel: "Search companies or services",
    placeholder: "e.g. KakaoTalk, Naver, iCloud",
    filterLabel: "Service categories",
    all: "All",
    clear: "Clear search",
    emptyTitle: "No matching guides found",
    emptyText: "Try another name or browse all services.",
    reset: "View all services",
    action: "View guide",
    more: "Show more services",
    count: (n: number) => `${n} ${n === 1 ? "service" : "services"}`,
    research: "Policy under review",
    researchToggle: "Include services under review",
    researchHelp: "KISO members whose digital legacy procedures have not yet been verified.",
    source: "KISO member list",
    website: "Official website",
    remaining: (n: number) => `Show ${n} more`,
  },
};

function DirectoryContent({ locale, initialQuery }: { locale: ServiceLocale; initialQuery: string }) {
  const t = copy[locale];
  const search = useCompositionSearch(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<ServiceFilter>("all");
  const [pagination, setPagination] = useState({ query: "", category: "all" as ServiceFilter, limit: DIRECTORY_BATCH_SIZE });
  const [showResearch, setShowResearch] = useState(false);
  const services = useMemo(() => getDirectoryServices(locale), [locale]);
  const searchable = useMemo(() => showResearch || search.query.trim() ? services : services.filter(item => item.availability === "published"), [showResearch, search.query, services]);
  const categories = getActiveCategories(searchable);
  const activeCategory = category === "all" || categories.some(item => item.id === category) ? category : "all";
  const filtered = useMemo(() => filterServices(searchable, search.query, activeCategory), [searchable, search.query, activeCategory]);
  const limit = pagination.query === search.query && pagination.category === activeCategory
    ? pagination.limit : DIRECTORY_BATCH_SIZE;
  const visible = filtered.slice(0, limit);

  function clearSearch() {
    search.reset("");
    setPagination({ query: "", category, limit: DIRECTORY_BATCH_SIZE });
    inputRef.current?.focus();
  }

  function resetFilters() {
    search.reset("");
    setCategory("all");
    setShowResearch(false);
    setPagination({ query: "", category: "all", limit: DIRECTORY_BATCH_SIZE });
    inputRef.current?.focus();
  }

  function chooseCategory(next: ServiceFilter) {
    setCategory(next);
    setPagination({ query: search.query, category: next, limit: DIRECTORY_BATCH_SIZE });
  }

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.heading}>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <div className={styles.searchArea}>
            <label htmlFor="directory-search">{t.searchLabel}</label>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon} aria-hidden="true"><SearchIcon /></span>
              <input id="directory-search" ref={inputRef} type="search" enterKeyHint="search" {...search.inputProps}
                placeholder={t.placeholder} />
              {search.inputProps.value && <button type="button" className={styles.clearSearch}
                aria-label={t.clear} onClick={clearSearch}>×</button>}
            </div>
          </div>
        </header>
        <div className={styles.filters} role="group" aria-label={t.filterLabel}>
          <button type="button" aria-pressed={activeCategory === "all"} onClick={() => chooseCategory("all")}>{t.all}</button>
          {categories.map(item => (
            <button type="button" key={item.id} aria-pressed={activeCategory === item.id}
              onClick={() => chooseCategory(item.id)}>{item.label[locale]}</button>
          ))}
        </div>
        <div className={styles.resultBar}>
          <p className={styles.resultCount} aria-live="polite" aria-atomic="true">{t.count(filtered.length)}</p>
          {!search.query.trim() && <label className={styles.researchToggle}>
            <input type="checkbox" checked={showResearch} onChange={e => { setShowResearch(e.target.checked); setCategory("all"); setPagination({ query: search.query, category: "all", limit: DIRECTORY_BATCH_SIZE }); }} />
            {t.researchToggle}
          </label>}
        </div>

        <div className={styles.list}>
          {visible.map(service => service.availability === "published" ? (
            <Link href={`${locale === "en" ? "/en" : ""}/company/${service.slug}`} key={service.slug} className={styles.serviceCard}>
              <img src={service.logo} alt="" width={40} height={40} />
              <span className={styles.cardText}>
                <strong>{service.name}</strong>
                <small>{service.summary}</small>
              </span>
              <span className={styles.cardAction}>{t.action}<ChevronIcon /></span>
            </Link>
          ) : (
            <article key={service.slug} className={`${styles.serviceCard} ${styles.researchCard}`}>
              <span className={styles.researchIcon} aria-hidden="true">{service.name.slice(0, 1)}</span>
              <span className={styles.cardText}><strong>{service.name}</strong><small>{t.research}</small></span>
              <a className={styles.researchLink} href={service.website} target="_blank" rel="noopener noreferrer">{t.website} ↗</a>
            </article>
          ))}

        </div>
        {filtered.some(item => item.availability === "research") && <p className={styles.researchNote}>{t.researchHelp} <a href={KISO_MEMBER_SOURCE} target="_blank" rel="noopener noreferrer">{t.source} ↗</a></p>}
        {!filtered.length && (
          <div className={styles.empty}>
            <strong>{t.emptyTitle}</strong>
            <p>{t.emptyText}</p>
            <button type="button" onClick={resetFilters}>{t.reset}</button>
          </div>
        )}
        {visible.length < filtered.length && (
          <div className={styles.moreRow}>
            <button type="button" className={styles.moreButton}
              aria-label={t.more}
              onClick={() => setPagination({ query: search.query, category: activeCategory, limit: limit + DIRECTORY_BATCH_SIZE })}>
              {t.remaining(Math.min(DIRECTORY_BATCH_SIZE, filtered.length - visible.length))}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function DirectoryRoute({ locale }: { locale: ServiceLocale }) {
  const initialQuery = useSearchParams().get("q") || "";
  return <DirectoryContent key={initialQuery} locale={locale} initialQuery={initialQuery} />;
}

export default function ServicesDirectory({ locale }: { locale: ServiceLocale }) {
  return <Suspense fallback={<main className={styles.page} />}><DirectoryRoute locale={locale} /></Suspense>;
}
