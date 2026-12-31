import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./ActionButton.css";

type ActionButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
};

export function ActionButton({
  children,
  variant = "primary",
  className = "",
  ...props
}: ActionButtonProps) {
  return (
    <a
      className={`action-button action-button--${variant} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
