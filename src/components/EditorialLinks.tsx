import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { editorialPages } from "@/content/studio-pages";
import { getBreadcrumbs } from "@/lib/seo";

export function EditorialBreadcrumbs({ path }: { path: string }) {
  const items = getBreadcrumbs(path);
  return <nav className="editorial-breadcrumbs" aria-label="Fil d’Ariane"><ol>{items.map((item, index) => <li key={item.path}>
    {index < items.length - 1 ? <Link to={item.path}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
  </li>)}</ol></nav>;
}

export function EditorialCards({ paths, label = "Pour aller plus loin" }: { paths: string[]; label?: string }) {
  const pages = paths.map(path => editorialPages.find(page => page.path === path)).filter(Boolean);
  return <section className="editorial-related studio-width" aria-label={label}>
    <div className="editorial-section-head" data-reveal><p className="studio-kicker">Le prochain pas</p><h2>{label}</h2></div>
    <div className="editorial-card-grid" data-reveal>{pages.map((page, index) => page && <Link to={page.path} className="editorial-card" key={page.path} data-tilt>
      <span className="editorial-card__top"><span>{page.category === "guide" ? "GUIDE PRATIQUE" : page.category === "service" ? "PRESTATION" : "LE STUDIO"}</span><span>0{index + 1}</span></span>
      <h3>{page.title}</h3><p>{page.description}</p><span className="editorial-card__link">{page.category === "guide" ? "Lire le guide" : "Découvrir"}<ArrowUpRight size={18} aria-hidden="true" /></span>
    </Link>)}</div>
  </section>;
}
