import clsx from "clsx";
import { ComponentProps } from "react";

// .eyebrow is the global class from site.css, kept because the motion layer selects it
// by name (D-46). The global p reset zeroes the margin-top, so this matches the div
// that the shipped pages used.
export function Eyebrow({ children, className, ...rest }: ComponentProps<"p">) {
  return (
    <p className={clsx("eyebrow", className)} data-ui="eyebrow" {...rest}>
      {children}
    </p>
  );
}
