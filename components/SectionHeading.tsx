import styles from "./SectionHeading.module.css";

interface Props {
  eyebrow: string;
  title: string;
}

export function SectionHeading({ eyebrow, title }: Props) {
  return (
    <header className={styles.header}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.underline} aria-hidden="true" />
    </header>
  );
}
