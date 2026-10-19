import type { ComponentType, SVGProps } from "react";

export const Sizes = {
  EXTRA_LARGE: 32,
  LARGE: 24,
  MEDIUM: 20,
  SMALL: 16,
} as const;

export type IconProps = SVGProps<SVGSVGElement> & {
  label?: string;
  size?: keyof typeof Sizes | number;
};

type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;

export function CreateIcon(Svg: SvgComponent, displayName: string) {
  function Icon({ label, size = Sizes.MEDIUM, ...rest }: IconProps) {
    const px = typeof size === "number" ? size : Sizes[size];

    return (
      <Svg
        aria-hidden={label ? undefined : true}
        aria-label={label ? "img" : undefined}
        fill="currentColor"
        focusable="false"
        height={px}
        role={label}
        width={px}
        {...rest}
      />
    );
  }
  Icon.displayName = displayName;
  return Icon;
}
