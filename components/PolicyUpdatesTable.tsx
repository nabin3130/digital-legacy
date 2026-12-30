"use client";

import { Fragment, useId, useState } from "react";
import type { PolicyUpdate } from "@/lib/policy-updates";
import styles from "./PolicyUpdatesTable.module.css";

type Locale = "ko" | "en";

/** A compact, keyboard-accessible table. Only the selected update is expanded. */
export default function PolicyUpdatesTable({ updates, locale }: { updates: PolicyUpdate[]; locale: Locale }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const prefix = useId();
  const en = locale === "en";
  const sorted = [...updates].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <table className={styles.table}>
      <caption className="visually-hidden">{en ? "Policy update history" : "정책 업데이트 내역"}</caption>
      <thead>
        <tr>
          <th scope="col" className={styles.dateColumn}>{en ? "Date" : "날짜"}</th>
          <th scope="col" className={styles.categoryColumn}>{en ? "Category" : "분류"}</th>
          <th scope="col">{en ? "Update" : "업데이트 내용"}</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((update, index) => {
          const key = `${update.date}-${update.title.ko}`;
          const detailId = `${prefix}-detail-${index}`;
          const isOpen = expanded === key;
          const toggle = () => setExpanded(current => current === key ? null : key);
          return (
            <Fragment key={key}>
              <tr className={`${styles.entry} ${isOpen ? styles.open : ""}`} onClick={toggle}>
                <td className={styles.dateColumn}><time dateTime={update.date}>{update.date.replaceAll("-", ".")}</time></td>
                <td className={styles.categoryColumn}><span>{update.category[locale]}</span></td>
                <td className={styles.titleCell}>
                  <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={detailId} onClick={event => { event.stopPropagation(); toggle(); }}>
                    <span>{update.title[locale]}</span>
                    <svg className={styles.chevron} aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none"><path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </td>
              </tr>
              <tr className={styles.detail} id={detailId} hidden={!isOpen}>
                <td colSpan={3}><p>{update.summary[locale]}</p></td>
              </tr>
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
