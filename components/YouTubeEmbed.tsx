"use client";

import { useState } from "react";
import styles from "./YouTubeEmbed.module.css";

interface Props {
  videoId: string;
}

export function YouTubeEmbed({ videoId }: Props) {
  const [loaded, setLoaded] = useState(false);
  const thumb = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className={styles.wrapper}>
      {loaded ? (
        <iframe
          className={styles.iframe}
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          className={styles.thumbnail}
          onClick={() => setLoaded(true)}
          aria-label="Play video"
          type="button"
        >
          <img src={thumb} alt="Video thumbnail" className={styles.thumbImg} />
          <span className={styles.playBtn} aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" width="64" height="64">
              <circle cx="32" cy="32" r="32" fill="rgba(0,0,0,0.55)" />
              <polygon points="25,20 48,32 25,44" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
