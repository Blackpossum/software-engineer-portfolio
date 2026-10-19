import clsx from "clsx";
import Link from "next/link";
import { ComponentProps } from "react";

import squareSvg from "../../../../public/icons/square-arrow-out-up-right.svg";
import { CreateIcon } from "../Icons/Icon";
import styles from "./LinkButton.module.css";

type CustomizedProps = {
  href: string;
  type: "app" | "download" | "external" | "page";
  variant: "compact" | "link" | "primary" | "secondary";
  withIcon?: boolean;
};

type LinkProps = CustomizedProps & Omit<ComponentProps<"a">, "type">;

const ExternalIcon = CreateIcon(squareSvg, "externalIcon");

export function LinkButton({
  children,
  className,
  download,
  href,
  type,
  variant,
  withIcon,
  ...rest
}: LinkProps) {
  const shared = {
    ...rest,
    className: clsx(styles.button, styles[variant], className),
    "data-ui": "link-button",
    "data-variant": variant,
  };

  switch (type) {
    case "app": {
      return (
        <a href={href} {...shared}>
          {children}
        </a>
      );
    }
    case "download": {
      return (
        <a download={download ?? true} href={href} {...shared}>
          {children}
        </a>
      );
    }
    case "external": {
      return (
        <a href={href} rel="noopener noreferrer" target="_blank" {...shared}>
          {children}
          {withIcon ? <ExternalIcon /> : null}
        </a>
      );
    }
    case "page": {
      return (
        <Link href={href} {...shared}>
          {children}
        </Link>
      );
    }
  }
}
