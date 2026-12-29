import clsx from "clsx";
import { ComponentProps, ReactNode } from "react";

import { Eyebrow } from "../Eyebrow/Eyebrow";

type SectionHeadProps = ComponentProps<"div"> & {
  eyebrow: string;
  heading: string;
  meta?: ReactNode;
};

// The class names stay global, not a CSS Module: the motion layer selects .eyebrow,
// .heading-l and .section-meta by name (D-46). data-ui is the hook for new motion.
export function SectionHead({
  className,
  eyebrow,
  heading,
  meta,
  ...rest
}: SectionHeadProps) {
  const title = (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="heading-l">{heading}</h2>
    </>
  );

  if (!meta) {
    return (
      <div
        className={clsx("section-head", className)}
        data-ui="section-head"
        {...rest}
      >
        {title}
      </div>
    );
  }

  return (
    <div
      className={clsx("section-head-row", className)}
      data-layout="row"
      data-ui="section-head"
      {...rest}
    >
      <div className="section-head-left">{title}</div>
      {/* A string is the mono meta line; an element (legend, link) renders as given. */}
      {typeof meta === "string" ? (
        <div className="section-meta">{meta}</div>
      ) : (
        meta
      )}
    </div>
  );
}
