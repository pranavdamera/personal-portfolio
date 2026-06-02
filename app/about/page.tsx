import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import styles from "./page.module.css";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/pranavdamera",
    value: "github.com/pranavdamera",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/psdamera",
    value: "linkedin.com/in/psdamera",
  },
  {
    label: "Email",
    href: "mailto:pdamera05@gmail.com",
    value: "Say Hello →",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <SectionHeading eyebrow="Get in touch" title="About" />
      <div className={styles.layout}>
        <div className={styles.profile}>
          <h2 className={styles.name}>Pranav Damera</h2>
          <p className={styles.tagline}>CS/CE @ GMU · Geospatial AI · Founder</p>

          <ul className={styles.socialList}>
            {socialLinks.map((link) => (
              <li key={link.label} className={styles.socialItem}>
                <span className={styles.socialLabel}>{link.label}</span>
                <Link
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className={styles.socialValue}
                >
                  {link.value}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.infoCol}>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Location</span>
              <span className={styles.infoValue}>Northern Virginia / Remote</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>University</span>
              <span className={styles.infoValue}>George Mason University, May 2027</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Focus</span>
              <span className={styles.infoValue}>Geospatial AI · Sensor Fusion · Healthcare ML</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Companies</span>
              <span className={styles.infoValue}>GoldenFlow Labs (Founder) · Avhita (Co-Founder) · Vanara</span>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
