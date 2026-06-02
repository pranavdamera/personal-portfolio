import { SectionHeading } from "@/components/SectionHeading";
import { TimelineItem } from "@/components/TimelineItem";
import { PageTransition } from "@/components/PageTransition";
import { workExperience, education, skillGroups } from "@/data/experience";
import styles from "./page.module.css";

export default function ExperiencePage() {
  return (
    <PageTransition>
      <SectionHeading eyebrow="Background" title="Experience" />

      <div className={styles.columns}>
        {/* Left column: Work */}
        <div className={styles.col}>
          <h2 className={styles.colTitle}>Work</h2>
          <div>
            {workExperience.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>

          {/* Skills below work */}
          <div className={styles.skills}>
            <h2 className={styles.colTitle} style={{ marginTop: "2.5rem" }}>
              Skills
            </h2>
            <div className={styles.skillGroups}>
              {skillGroups.map((group) => (
                <div key={group.label} className={styles.skillGroup}>
                  <p className={styles.skillLabel}>{group.label}</p>
                  <div className={styles.skillTags}>
                    {group.skills.map((s) => (
                      <span key={s} className={styles.skillTag}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Education */}
        <div className={styles.col}>
          <h2 className={styles.colTitle}>Education</h2>
          <div>
            {education.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
