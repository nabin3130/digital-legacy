"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useRef, useState } from "react";
import { ChevronIcon, SearchIcon } from "@/components/GuideIcons";
import { useCompositionSearch } from "@/components/useCompositionSearch";
import {
  DIRECTORY_BATCH_SIZE, filterServices, getActiveCategories, getServices,
  serviceCategories, type ServiceFilter, type ServiceLocale,
} from "@/lib/service-catalog";
import styles from "@/app/services/Services.module.css";

const copy = {
  ko: {
    title: "서비스별 디지털 유산 안내",
    description: "회사나 서비스 이름을 검색하거나 분야별로 정리 방법을 찾아보세요.",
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
    count: (n: number) => `${n}개 안내`,
    remaining: (n: number) => `${n}개 더 보기`,
  },
  en: {
    title: "Digital legacy guides by service",
    description: "Search by company or service, or browse by category to find the right guide.",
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
    count: (n: number) => `${n} ${n === 1 ? "guide" : "guides"}`,
    remaining: (n: number) => `Show ${n} more`,
  },
};

function DirectoryContent({ locale, initialQuery }: { locale: ServiceLocale; initialQuery: string }) {
  const t = copy[locale];
  const search = useCompositionSearch(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<ServiceFilter>("all");
  const [pagination, setPagination] = useState({ query: "", category: "all" as ServiceFilter, limit: DIRECTORY_BATCH_SIZE });
  const services = useMemo(() => getServices(locale), [locale]);
  const categories = getActiveCategories();
  const filtered = useMemo(() => filterServices(services, search.query, category), [services, search.query, category]);
  const limit = pagination.query === search.query && pagination.category === category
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
          <button type="button" aria-pressed={category === "all"} onClick={() => chooseCategory("all")}>{t.all}</button>
          {categories.map(item => (
            <button type="button" key={item.id} aria-pressed={category === item.id}
              onClick={() => chooseCategory(item.id)}>{item.label[locale]}</button>
          ))}
        </div>
        <p className={styles.resultCount} aria-live="polite" aria-atomic="true">{t.count(filtered.length)}</p>

        <div className={styles.list}>
          {visible.map(service => (
            <Link href={`${locale === "en" ? "/en" : ""}/company/${service.slug}`} key={service.slug}
              className={styles.serviceCard}>
              <img src={service.logo} alt="" width={40} height={40} />
              <span className={styles.cardText}>
                <strong>{service.name}</strong>
                <small>{service.summary}</small>
                <span className={styles.categoryText}>
                  {service.categories.map(id => serviceCategories.find(c => c.id === id)?.label[locale]).join(" · ")}
                </span>
              </span>
              <span className={styles.cardAction}>{t.action}<ChevronIcon /></span>
            </Link>
          ))}
        </div>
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
              onClick={() => setPagination({ query: search.query, category, limit: limit + DIRECTORY_BATCH_SIZE })}>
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
