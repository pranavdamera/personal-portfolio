"use client";

import Link from "next/link";
import { motion } from "motion/react";
import styles from "./page.module.css";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const navButtons = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/about" },
  { label: "GitHub ↗", href: "https://github.com/pranavdamera", external: true },
];

export default function HeroPage() {
  return (
    <section className={styles.hero}>
      <motion.p className={styles.label} {...fadeUp(0)}>
        Computer Engineer · Founder · Builder
      </motion.p>

      <motion.h1 className={styles.name} {...fadeUp(0.3)}>
        Pranav Damera
      </motion.h1>

      <motion.p className={styles.tagline} {...fadeUp(0.6)}>
        Building intelligence at the intersection of sensors, geospatial data,
        and physical-world AI.
      </motion.p>

      <motion.div className={styles.buttons} {...fadeUp(0.9)}>
        {navButtons.map((btn) => (
          <Link
            key={btn.href}
            href={btn.href}
            target={btn.external ? "_blank" : undefined}
            rel={btn.external ? "noopener noreferrer" : undefined}
            className={styles.btn}
          >
            {btn.label}
          </Link>
        ))}
      </motion.div>
    </section>
  );
}
