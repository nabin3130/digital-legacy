"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import HomeWizardStage from "@/components/HomeWizardStage";
import HomePolicyOverview from "@/components/HomePolicyOverview";
import { ChevronIcon, SearchIcon } from "@/components/GuideIcons";
import { useCompositionSearch } from "@/components/useCompositionSearch";
import { useHomeJourney } from "@/components/useHomeJourney";
import { companyTopicsHref } from "@/lib/home-journey";
import { filterServices, getServices, type ServiceLocale } from "@/lib/service-catalog";
import styles from "@/app/Home.module.css";

const BATCH = 8;
const copy = {
  ko: {
    hero: "남겨진 디지털 기록을 정리할 수 있도록 도와드립니다.",
    description: "계정 삭제부터 데이터 다운로드, 추모 계정 전환까지 회사별 공식 절차를 안내합니다.",
    start: "안내 시작",
    mine: "미리 준비하기", mineDesc: "내 디지털 기록을 어떻게 남길지 준비해요.",
    deceased: "사후 정리하기", deceasedDesc: "고인의 계정과 데이터를 정리해요.",
    mineContext: "내 계정 미리 준비하기", deceasedContext: "고인의 계정 정리하기",
    title: "어떤 서비스를 이용하시나요?", deceasedTitle: "고인이 이용했던 서비스를 선택해 주세요.",
    search: "회사 또는 서비스 검색", placeholder: "예: 카카오톡, 네이버, 아이클라우드",
    back: "이전", clear: "검색어 지우기", count: (n:number)=>`${n}개 서비스`,
    empty: "일치하는 서비스가 없어요.", reset: "전체 서비스 보기", more: "서비스 더 보기",
  },
  en: {
    hero: "We help you manage the digital records left behind.",
    description: "Find official guidance on account deletion, data downloads, and memorial profiles.",
    start: "Get started",
    mine: "Plan ahead", mineDesc: "Decide what happens to your digital records.",
    deceased: "After a death", deceasedDesc: "Manage the accounts and data of someone who died.",
    mineContext: "Plan ahead for my accounts", deceasedContext: "Manage a deceased person's accounts",
    title: "Which service do you use?", deceasedTitle: "Which service did the person use?",
    search: "Search companies or services", placeholder: "e.g. KakaoTalk, Naver, iCloud",
    back: "Back", clear: "Clear search", count: (n:number)=>`${n} ${n===1?"service":"services"}`,
    empty: "No matching services found.", reset: "View all services", more: "Show more services",
  },
};

export default function HomeGuide({locale}:{locale:ServiceLocale}) {
  const t=copy[locale];
  const {audience,step,scrollOnChange,chooseAudience,goBack}=useHomeJourney(locale==="en");
  const search=useCompositionSearch();
  const inputRef=useRef<HTMLInputElement>(null);
  const [page,setPage]=useState({query:"",limit:BATCH});
  const services=useMemo(()=>getServices(locale),[locale]);
  const filtered=useMemo(()=>filterServices(services,search.query),[services,search.query]);
  const limit=page.query===search.query?page.limit:BATCH;
  // Reset paging for every committed query, including returning to a previous search.
  if(page.query!==search.query)setPage({query:search.query,limit:BATCH});

  function resetSearch(focus=false) {
    search.reset("");
    setPage({query:"",limit:BATCH});
    if(focus)inputRef.current?.focus();
  }

  return <main className={styles.home}>
    {step==="audience"&&<section className={`${styles.hero} ${styles.compactHero}`}><div className="container"><div className={styles.heroContent}><h1>{t.hero}</h1><p>{t.description}</p></div></div></section>}
    <HomeWizardStage step={step} scrollOnChange={scrollOnChange}>
      {step==="audience"?<section className={styles.start}><div className={styles.narrow}>
        <h2 className="visually-hidden">{t.start}</h2>
        <div className={styles.entryPaths}>
          {(["mine","deceased"] as const).map(id=><button type="button" key={id} onClick={()=>{resetSearch();chooseAudience(id);}}>
            <span><strong>{t[id]}</strong><small>{id==="mine"?t.mineDesc:t.deceasedDesc}</small></span>
            <span className={styles.nextCue} aria-hidden="true"><ChevronIcon/></span>
          </button>)}
        </div>
      </div></section>:<section className={styles.servicePicker}><div className={styles.narrow}>
        <button type="button" className={styles.pickerBack} onClick={()=>{resetSearch();goBack();}}>← {t.back}</button>
        {audience!=="unsure"&&<p className={styles.pickerContext}>{audience==="deceased"?t.deceasedContext:t.mineContext}</p>}
        <h1>{audience==="deceased"?t.deceasedTitle:t.title}</h1>
        <div className={styles.pickerSearch}>
          <label htmlFor="home-service-search">{t.search}</label>
          <div className={styles.pickerInput}><span aria-hidden="true"><SearchIcon/></span>
            <input id="home-service-search" ref={inputRef} type="search" enterKeyHint="search" placeholder={t.placeholder} {...search.inputProps}/>
            {search.inputProps.value&&<button type="button" aria-label={t.clear} onClick={()=>resetSearch(true)}>×</button>}
          </div>
        </div>
        <p className={styles.pickerCount} aria-live="polite" aria-atomic="true">{t.count(filtered.length)}</p>
        {filtered.length>0?<ul className={styles.pickerList}>{filtered.slice(0,limit).map(service=><li key={service.slug}>
          <Link href={companyTopicsHref(service.slug,audience,locale==="en")} className={styles.pickerRow}>
            <img src={service.logo} alt="" width={32} height={32}/><strong>{service.name}</strong>
            <span aria-hidden="true"><ChevronIcon/></span>
          </Link>
        </li>)}</ul>:<div className={styles.pickerEmpty}><p>{t.empty}</p><button type="button" onClick={()=>resetSearch(true)}>{t.reset}</button></div>}
        {filtered.length>limit&&<button type="button" className={styles.pickerMore} onClick={()=>setPage({query:search.query,limit:limit+BATCH})}>{t.more} ({Math.min(BATCH,filtered.length-limit)})</button>}
      </div></section>}
    </HomeWizardStage>
    {step==="audience"&&<HomePolicyOverview locale={locale}/>}
  </main>;
}
