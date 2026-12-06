import { Fragment, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check, Plus } from "lucide-react";
import Footer from "@/components/Footer";
import { StudioLink } from "@/components/StudioEditorial";
import { EditorialBreadcrumbs, EditorialCards } from "@/components/EditorialLinks";
import { type EditorialPage as EditorialPageData } from "@/content/studio-pages";
import { ServiceRate, StudioPricing } from "@/components/StudioPricing";
import { EditorialScene } from "@/components/editorial/EditorialScene";
import { EditorialFinale, EditorialHeroFoot, EditorialInterlude, EditorialMotionControl, EditorialPaint } from "@/components/editorial/EditorialAtmosphere";
import { useStudioMotion } from "@/hooks/useStudioMotion";
import { useAmbientMotion } from "@/hooks/useAmbientMotion";

export default function EditorialPage({ page }: { page: EditorialPageData }) {
  const { pathname, hash } = useLocation();
  const isGuide = page.category === "guide";
  const [paused, setPaused] = useState(false);
  const ambientRef = useAmbientMotion<HTMLDivElement>({ paused });
  const motionRef = useStudioMotion<HTMLDivElement>({ paused, mobileParallax: true });
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      target.closest("[data-reveal]")?.classList.add("is-revealed");
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return <div ref={ambientRef} className={`studio-site studio-inner editorial-page editorial-page--${page.category}`} data-editorial-path={page.path} data-effects-paused={paused}>
    <div ref={motionRef}>
    <main id="main-content" tabIndex={-1}>
      <header className="editorial-hero">
        <div className="editorial-hero__backdrop" aria-hidden="true"><EditorialPaint className="editorial-paint--hero" eager /><span className="editorial-hero__grid" /></div>
        <div className="studio-width">
        <div className="editorial-hero__topline"><EditorialBreadcrumbs path={page.path} /><EditorialMotionControl paused={paused} onToggle={() => setPaused(value => !value)} /></div>
        <div className="editorial-hero__layout"><div className="editorial-hero__copy">
          <p className="studio-kicker"><span>{isGuide ? "Les guides de la Cave" : "MTNR Studio"}</span> / {page.eyebrow}</p>
          <h1>{page.title}</h1><p className="editorial-intro">{page.intro}</p>
          {page.category === "service" && <ServiceRate path={page.path} />}
          {isGuide ? <p className="editorial-byline">Par <Link to="/a-propos">MTNR Studio</Link><span aria-hidden="true">·</span><time dateTime="2026-12-06">6 décembre 2026</time>{page.readingTime && <><span aria-hidden="true">·</span><span>{page.readingTime}</span></>}</p> : <div className="studio-actions"><StudioLink to="/book">Parlons de ton projet</StudioLink><a className="editorial-text-link" href="#sommaire">Explorer la page <ArrowDown size={17} aria-hidden="true" /></a></div>}
        </div><div className="editorial-hero__art"><EditorialScene path={page.path} /><div className="editorial-art-caption"><span>{isGuide ? "MOINS DE FLOU. PLUS DE SON." : "LA MATIÈRE DE TON PROCHAIN MORCEAU."}</span><Link to={isGuide ? "/guides" : "/what-we-do"}>{isGuide ? "Tous les guides" : "Entrer dans le studio"}<ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></div>
        <EditorialHeroFoot path={page.path} guide={isGuide} />
        </div>
      </header>

      {page.path === "/tarifs-studio" && <StudioPricing />}
      <div className="editorial-body studio-width">
        <aside className="editorial-aside"><nav id="sommaire" className="editorial-toc" aria-label="Sommaire de la page"><p>Dans cette page</p><ol>{page.sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>)}{Boolean(page.faqs?.length) && <li><a href="#questions">Questions fréquentes</a></li>}</ol></nav><Link to="/book" className="editorial-aside-cta">Ton projet commence ici<ArrowUpRight size={18} aria-hidden="true" /></Link></aside>
        <article className="editorial-copy" aria-label={page.title}>
          {page.sections.map((section, index) => <Fragment key={section.id}><section id={section.id} className="editorial-section" aria-labelledby={`${section.id}-heading`} data-reveal>
            <p className="editorial-section-index">{String(index + 1).padStart(2, "0")} /</p><h2 id={`${section.id}-heading`}>{section.title}</h2>
            {section.paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            {section.bullets && <ul className="editorial-checklist">{section.bullets.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>}
            {section.steps && <ol className="editorial-steps">{section.steps.map((step, i) => <li key={step.title}><span className="editorial-step-number">{String(i + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>}
            {section.table && <div className="editorial-table-wrap" role="region" aria-label={section.title} tabIndex={0}><table><thead><tr>{section.table.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>}
            {section.links && <div className="editorial-section-links">{section.links.map(link => <Link key={link.href} to={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>}
          </section>{index === Math.min(1, page.sections.length - 1) && <EditorialInterlude path={page.path} guide={isGuide} />}</Fragment>)}
          {Boolean(page.faqs?.length) && <section id="questions" className="editorial-faq" aria-labelledby="editorial-faq-title" data-reveal><p className="studio-kicker">On en parle</p><h2 id="editorial-faq-title">Questions fréquentes</h2>{page.faqs!.map(faq => <details key={faq.question}><summary>{faq.question}<Plus size={18} aria-hidden="true" /></summary><div><p>{faq.answer}</p></div></details>)}</section>}
          {Boolean(page.sources?.length) && <section className="editorial-sources" aria-label="Sources et documentation"><h2>Pour approfondir</h2><p>Ces documentations complètent le guide. Les paramètres de ton projet se confirment avec le studio.</p><ul>{page.sources!.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul></section>}
        </article>
      </div>
      {page.related.length > 0 && <EditorialCards paths={page.related} />}
      <EditorialFinale path={page.path} />
    </main></div><Footer />
  </div>;
}
