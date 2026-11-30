"use client";

import { useState } from "react";
import styles from "./post.module.css";

const reactions = [
  ["Helpful", "👍"],
  ["Loved it", "♡"],
  ["Well done", "👏"],
  ["Neutral", "😐"],
  ["Unhelpful", "👎"],
];

export default function PostReactions() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={styles.reactions} role="group" aria-label="React to this article">
      {reactions.map(([label, symbol]) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          aria-pressed={selected === label}
          onClick={() => setSelected((current) => current === label ? null : label)}
        >
          <span aria-hidden="true">{symbol}</span>
        </button>
      ))}
    </div>
  );
}
