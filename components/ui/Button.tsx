import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost";

type ButtonSize =
  | "sm"
  | "md"
  | "lg";

interface CommonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type ButtonModeProps = CommonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "type"
  > & {
    href?: never;
    type?: "button" | "submit" | "reset";
  };

type LinkModeProps = CommonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "children" | "className"
  > & {
    href: string;
  };

type ButtonProps =
  | ButtonModeProps
  | LinkModeProps;

export default function Button(
  props: ButtonProps
) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
  } = props;

  const baseStyle =
    "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variants: Record<
    ButtonVariant,
    string
  > = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700",

    secondary:
      "bg-gray-100 text-gray-900 hover:bg-gray-200",

    outline:
      "border border-blue-600 bg-transparent text-blue-600 hover:bg-blue-50",

    ghost:
      "bg-transparent text-blue-600 hover:bg-blue-50",
  };

  const sizes: Record<
    ButtonSize,
    string
  > = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const styles = [
    baseStyle,
    variants[variant],
    sizes[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Navigation mode
  if (props.href !== undefined) {
    const {
      href,
      children: _children,
      variant: _variant,
      size: _size,
      className: _className,
      ...linkProps
    } = props;

    return (
      <Link
        href={href}
        className={styles}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  // Button mode
  const {
    children: _children,
    variant: _variant,
    size: _size,
    className: _className,
    href: _href,
    ...buttonProps
  } = props;

  return (
    <button
      type={props.type ?? "button"}
      className={styles}
      {...buttonProps}
    >
      {children}
    </button>
  );
}