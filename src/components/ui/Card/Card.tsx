import clsx from "clsx";
import { HTMLAttributes } from "react";

import styles from "./Card.module.css";

// HTMLAttributes (not ComponentProps<"div">) so one props type fits div, article and li.
type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "div" | "li";
  size: "lg" | "md" | "media" | "sm" | "xl";
};

export function Card({
  as: Element = "div",
  children,
  className,
  size,
  ...rest
}: CardProps) {
  return (
    <Element
      className={clsx(styles.card, styles[size], className)}
      data-size={size}
      data-ui="card"
      {...rest}
    >
      {children}
    </Element>
  );
}
