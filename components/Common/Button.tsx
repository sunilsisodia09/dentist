import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline";
  className?: string;
  showIcon?: boolean;
  external?: boolean;
};

export default function Button({
  href,
  children,
  variant = "dark",
  className = "",
  showIcon = true,
  external = false,
}: Props) {
  const buttonClass = [
    "button",
    `button-${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (external) {
    return (
      <a
        href={href}
        className={buttonClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>{children}</span>
        {showIcon && <ArrowUpRight size={17} aria-hidden="true" />}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClass}>
      <span>{children}</span>
      {showIcon && <ArrowUpRight size={17} aria-hidden="true" />}
    </Link>
  );
}