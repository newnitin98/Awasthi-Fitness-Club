import { type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp";
type Size    = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-md transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#E31E24] text-white hover:bg-[#B71C1C] hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-[#E31E24]",
  secondary:
    "border-2 border-[#E31E24] text-[#E31E24] bg-transparent hover:bg-[#E31E24] hover:text-white focus-visible:ring-[#E31E24]",
  ghost:
    "border-2 border-white text-white bg-transparent hover:bg-white hover:text-[#0D0D0D] focus-visible:ring-white",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1DA851] hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-[#25D366]",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

interface SharedProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | LinkProps;

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: Props) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as LinkProps;
    return (
      <a href={href} className={cls} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
