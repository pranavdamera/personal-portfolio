"use client";

import ReactGitHubCalendar from "react-github-calendar";
import styles from "./GitHubCalendar.module.css";

interface Props {
  username: string;
}

const theme = {
  dark: [
    "var(--color-surface-hover)",
    "#1a3f30",
    "#2a6b50",
    "#3a8a6a",
    "#4a9b7f",
  ],
};

export function GitHubCalendar({ username }: Props) {
  return (
    <div className={styles.wrapper}>
      <ReactGitHubCalendar
        username={username}
        colorScheme="dark"
        blockSize={13}
        blockMargin={4}
        theme={theme}
        style={{ fontFamily: "var(--font-mono)" }}
      />
    </div>
  );
}
