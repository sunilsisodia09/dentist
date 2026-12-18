"use client";

import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  label?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  label,
  type = "button",
  ...props
}: ButtonProps) {
  const content = children ?? label;

  const classes = `common-button common-button-${variant} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}