"use client";

import Link from "next/link";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { ChevronIcon } from "@/components/GuideIcons";
import styles from "./CompanyGuideShell.module.css";

type GuidePresentation = { overview: ReactNode; identity: ReactNode; source: ReactNode };
const PresentationContext = createContext<GuidePresentation | null>(null);

/** Server-rendered company information is placed according to the current help state. */
export function CompanyGuidePresentation({ overview, identity, source, children }: GuidePresentation & { children: ReactNode }) {
  return <PresentationContext.Provider value={{ overview, identity, source }}>{children}</PresentationContext.Provider>;
}

export type GuideAudience = "mine" | "deceased";
export type GuideRoute = { id: string | number; title: string; description?: string | null };

export function readGuideAudience(value: unknown): GuideAudience | null {
  return value === "mine" || value === "deceased" ? value : null;
}

/** Keep explicit valid routes; old audience-only URLs open the first help topic. */
export function selectedGuideRoute<T extends GuideRoute>(routes: readonly T[], id: T["id"] | null): T | undefined {
  return routes.find(route => route.id === id) ?? routes[0];
}

export default function CompanyGuideShell({ companyName, locale = "ko", audience, routes, selectedRouteId, onSelectRoute, onReset, children }: {
  companyName: string;
  locale?: "ko" | "en";
  audience: GuideAudience | null;
  routes: Record<GuideAudience, readonly GuideRoute[]>;
  selectedRouteId?: string | number;
  onSelectRoute: (audience: GuideAudience, id: string | number) => void;
  onReset: () => void;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const otherTopics = useRef<HTMLDetailsElement>(null);
  const presentation = useContext(PresentationContext);
  const en = locale === "en";
  const groups = ["mine", "deceased"] as const;
  const showingDetail = audience !== null && selectedRouteId !== undefined &&
    routes[audience].some(route => route.id === selectedRouteId);
  const groupTitle = (group: GuideAudience) => en
    ? (group === "mine" ? "Plan ahead for my account" : "Manage a deceased person's account")
    : (group === "mine" ? "내 계정 미리 준비하기" : "고인의 계정 정리하기");

  function focusHeading(selector: string, showBack = false) {
    requestAnimationFrame(() => {
      const heading = root.current?.querySelector<HTMLElement>(selector);
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      (showBack ? root.current : heading)?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function select(group: GuideAudience, id: string | number) {
    onSelectRoute(group, id);
    if (otherTopics.current) otherTopics.current.open = false;
    focusHeading("[data-guide-detail] h2, [data-guide-detail] h1", true);
  }
  function reset() {
    onReset();
    focusHeading("[data-guide-topics-heading]");
  }

  function topicGroups(compact: boolean) {
    return groups.map(group => (
      <div className={compact ? styles.menuGroup : styles.topicGroup} key={group}>
        <h3>{groupTitle(group)}</h3>
        {routes[group].length > 0 ? (
          <ul className={styles.topicList}>
            {routes[group].map(route => (
              <li key={route.id}>
                <button type="button"
                  aria-current={showingDetail && group === audience && route.id === selectedRouteId ? "page" : undefined}
                  onClick={() => select(group, route.id)}>
                  <span>
                    <strong>{route.title}</strong>
                    {!compact && route.description && <small>{route.description}</small>}
                  </span>
                  {!compact && <span className={styles.chevron} aria-hidden="true"><ChevronIcon /></span>}
                </button>
              </li>
            ))}
          </ul>
        ) : <p className={styles.empty}>{en ? "No registered guides yet." : "아직 등록된 안내가 없어요."}</p>}
      </div>
    ));
  }

  return (
    <section ref={root} className={`${styles.shell} ${showingDetail ? styles.focusedShell : ""}`} aria-label={en ? `${companyName} help` : `${companyName} 도움말`}>
      {!showingDetail ? (
        <>
          {presentation && <div className={styles.entryOverview}>{presentation.overview}</div>}
          <h2 data-guide-topics-heading tabIndex={-1} className={styles.title}>
            {en ? "What would you like help with?" : "어떤 도움이 필요하세요?"}
          </h2>
          <div className={styles.topicGrid}>{topicGroups(false)}</div>
          <div className={styles.documents}>
            <span>{en ? "Check commonly requested documents before applying." : "신청 전에 공통 준비서류를 확인하세요."}</span>
            <Link href={en ? "/en/prepare#documents" : "/prepare#documents"}>
              {en ? "View required documents" : "준비서류 보기"} <ChevronIcon />
            </Link>
          </div>
        </>
      ) : (
        <>
          <button type="button" className={styles.back} onClick={reset}>
            ← {en ? "All help topics" : "전체 도움 항목 보기"}
          </button>
          {presentation?.identity}
          <div className={styles.detail} data-guide-detail>{children}</div>
          {presentation?.source}
          <details ref={otherTopics} className={styles.otherTopics}>
            <summary>{en ? "Browse other help topics" : "다른 도움 항목 보기"}</summary>
            <nav aria-label={en ? "Other help topics" : "다른 도움 항목"}>{topicGroups(true)}</nav>
          </details>
        </>
      )}
    </section>
  );
}
