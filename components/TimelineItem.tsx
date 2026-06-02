"use client";

import { ExperienceEntry } from "@/data/experience";
import styles from "./TimelineItem.module.css";

interface Props {
  item: ExperienceEntry;
}

function LogoBadge({ company, logo }: { company: string; logo?: string }) {
  const initials = company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (!logo) {
    return <div className={styles.logoFallback}>{initials}</div>;
  }

  return (
    <div className={styles.logoWrapper}>
      <img
        src={logo}
        alt={company}
        className={styles.logoImg}
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = "none";
          const fallback = target.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <div className={styles.logoFallbackHidden}>{initials}</div>
    </div>
  );
}

export function TimelineItem({ item }: Props) {
  return (
    <article className={styles.item}>
      <div className={styles.header}>
        <LogoBadge company={item.company} logo={item.logo} />
        <div className={styles.meta}>
          <h3 className={styles.role}>{item.role}</h3>
          <p className={styles.company}>{item.company}</p>
        </div>
        <div className={styles.aside}>
          <span className={styles.dateRange}>
            {item.startDate} – {item.endDate}
          </span>
          <span className={styles.location}>{item.location}</span>
        </div>
      </div>
      {item.description && (
        <p className={styles.description}>{item.description}</p>
      )}
      {item.highlights.length > 0 && (
        <ul className={styles.highlights}>
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
