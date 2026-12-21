import Link from "next/link";
import type { ComponentProps } from "react";

const styles = {
  primary: "bg-orange-strong text-white hover:bg-orange-strong/90",
  secondary: "border border-line bg-white text-ink hover:bg-surface",
} as const;

type Props = { variant?: keyof typeof styles } & ComponentProps<typeof Link>;

export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return (
    <Link
      className={`inline-flex h-13 items-center justify-center rounded-full px-7 font-semibold transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
