import clsx from "clsx";
import { ComponentProps } from "react";

import styles from "./Eyebrow.module.css";

export function Eyebrow({ children, className, ...rest }: ComponentProps<"p">) {
  return (
    <p className={clsx(styles.eyebrow, className)} data-ui="eyebrow" {...rest}>
      {children}
    </p>
  );
}
