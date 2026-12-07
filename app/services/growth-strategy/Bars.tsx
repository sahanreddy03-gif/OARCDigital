import type { CSSProperties } from "react";
import s from "./strategy.module.css";

// Rising bars, a picture only: the heights stand for no real figures.
const heights = [1.3, 2, 1.6, 2.6, 2.2, 3.2, 2.8, 3.9, 3.4, 4.6, 8.5, 12, 10, 15.5, 20, 17.5, 25, 32];

export default function Bars() {
  return (
    <div className={s.bars} aria-hidden="true">
      {heights.map((h, i) => (
        <i key={i} style={{ "--h": h, "--i": i } as CSSProperties} />
      ))}
    </div>
  );
}
