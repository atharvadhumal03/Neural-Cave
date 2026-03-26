import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
  target?: string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  target,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ripple-btn";

  const styles =
    variant === "primary"
      ? "bg-forest-deep text-forest-accent border border-forest-deep hover:bg-forest-neural hover:border-forest-neural hover:text-white"
      : "bg-transparent text-forest-light border border-forest-light/40 hover:border-forest-light hover:bg-forest-light/10";

  const cls = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
