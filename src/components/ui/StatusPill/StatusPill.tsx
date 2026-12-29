import clsx from "clsx";
import { ComponentProps } from "react";

import styles from "./StatusPill.module.css";

export function StatusPill({
  children,
  className,
  ...rest
}: ComponentProps<"span">) {
  return (
    <span
      className={clsx(styles.pill, className)}
      data-ui="status-pill"
      {...rest}
    >
      <span aria-hidden="true" className={styles.dot} />
      {children}
    </span>
  );
}
