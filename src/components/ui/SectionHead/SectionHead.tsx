import clsx from "clsx";
import { ComponentProps } from "react";

import { Eyebrow } from "../Eyebrow/Eyebrow";
import styles from "./SectionHead.module.css";

type SectionHeadProps = ComponentProps<"div"> & {
  eyebrow: string;
  heading: string;
  meta?: string;
};

export function SectionHead({
  className,
  eyebrow,
  heading,
  meta,
  ...rest
}: SectionHeadProps) {
  return (
    <div
      className={clsx(styles.head, meta && styles.row, className)}
      data-layout={meta ? "row" : undefined}
      data-ui="section-head"
      {...rest}
    >
      <div className={styles.text}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={styles.heading}>{heading}</h2>
      </div>
      {meta ? <p className={styles.meta}>{meta}</p> : null}
    </div>
  );
}
