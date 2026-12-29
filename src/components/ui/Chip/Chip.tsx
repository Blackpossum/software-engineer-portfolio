import clsx from "clsx";
import { ComponentProps } from "react";

import styles from "./Chip.module.css";

type ChipProps = ComponentProps<"span"> & {
  size?: "default" | "small";
  tone?: "accent" | "default";
};

export function Chip({
  children,
  className,
  size = "default",
  tone = "default",
  ...rest
}: ChipProps) {
  return (
    <span
      className={clsx(
        styles.chip,
        tone === "accent" && styles.accent,
        size === "small" && styles.small,
        className,
      )}
      data-size={size}
      data-tone={tone}
      data-ui="chip"
      {...rest}
    >
      {children}
    </span>
  );
}
