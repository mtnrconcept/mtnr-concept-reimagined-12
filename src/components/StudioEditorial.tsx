import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import type { MouseEvent, ReactNode } from "react";
import { useNavigation } from "@/components/effects/NavigationContext";

export function StudioLink({ to, children, variant = "primary", arrow = true, onClick }: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "text";
  arrow?: boolean;
  onClick?: () => void;
}) {
  const { triggerVideoTransition } = useNavigation();
  const { pathname } = useLocation();
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    onClick?.();
    if (pathname !== to && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      triggerVideoTransition(to);
    }
  }
  return <Link to={to} aria-current={pathname === to ? "page" : undefined} onClick={handleClick} className={`studio-button studio-button--${variant}`}>
    <span>{children}</span>{arrow && <ArrowUpRight size={18} aria-hidden="true" />}
  </Link>;
}

export function StudioPageIntro({ number, label, title, children, image }: {
  number: string;
  label: string;
  title: string;
  children: ReactNode;
  image?: string;
}) {
  return <header className={`studio-page-intro ${image ? "studio-page-intro--image" : ""}`}>
    {image && <img src={image} alt="" aria-hidden="true" className="studio-page-intro__image" />}
    <div className="studio-width studio-page-intro__inner">
      <div className="studio-kicker"><span>{number} /</span> {label}</div>
      <h1>{title}</h1>
      <div className="studio-page-intro__description">{children}</div>
    </div>
  </header>;
}
