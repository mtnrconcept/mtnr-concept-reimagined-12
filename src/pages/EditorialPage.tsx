import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, AudioLines, Check, Plus } from "lucide-react";
import Footer from "@/components/Footer";
import { StudioLink } from "@/components/StudioEditorial";
import { EditorialBreadcrumbs, EditorialCards } from "@/components/EditorialLinks";
import { type EditorialPage as EditorialPageData } from "@/content/studio-pages";
import { ServiceRate, StudioPricing } from "@/components/StudioPricing";

export default function EditorialPage({ page }: { page: EditorialPageData }) {
  const { pathname, hash } = useLocation();
  const isGuide = page.category === "guide";
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return <div className={`studio-site studio-inner editorial-page editorial-page--${page.category}`}>
    <main id="main-content" tabIndex={-1}>
      <header className="editorial-hero studio-width">
        <EditorialBreadcrumbs path={page.path} />
        <div className="editorial-hero__layout"><div>
          <p className="studio-kicker"><span>{isGuide ? "Les guides de la Cave" : "MTNR Studio"}</span> / {page.eyebrow}</p>
          <h1>{page.title}</h1><p className="editorial-intro">{page.intro}</p>
          {page.category === "service" && <ServiceRate path={page.path} />}
          {isGuide ? <p className="editorial-byline">Par <Link to="/a-propos">MTNR Studio</Link><span aria-hidden="true">·</span><time dateTime="2026-12-06">6 décembre 2026</time>{page.readingTime && <><span aria-hidden="true">·</span><span>{page.readingTime}</span></>}</p> : <div className="studio-actions"><StudioLink to="/book">Parlons de ton projet</StudioLink><a className="editorial-text-link" href="#sommaire">Explorer la page <ArrowDown size={17} aria-hidden="true" /></a></div>}
        </div><aside className="editorial-hero__note" aria-label={isGuide ? "Dans ce guide" : "Ton projet au studio"}>
          <AudioLines size={44} strokeWidth={1} aria-hidden="true" /><span className="editorial-note-label">{isGuide ? "MOINS DE FLOU. PLUS DE SON." : "GENÈVE / FRANCE VOISINE"}</span>
          <p>{isGuide ? "Préparer les bonnes choses. Garder de la place pour créer." : "Une intention. Un échange. Un son qui te ressemble."}</p>
          <Link to={isGuide ? "/guides" : "/contact"}>{isGuide ? "Tous les guides" : "Contacter la Cave"}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </aside></div>
      </header>

      {page.path === "/tarifs-studio" && <StudioPricing />}
      <div className="editorial-body studio-width">
        <aside className="editorial-aside"><nav id="sommaire" className="editorial-toc" aria-label="Sommaire de la page"><p>Dans cette page</p><ol>{page.sections.map((section, index) => <li key={section.id}><a href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>)}{Boolean(page.faqs?.length) && <li><a href="#questions">Questions fréquentes</a></li>}</ol></nav><Link to="/book" className="editorial-aside-cta">Ton projet commence ici<ArrowUpRight size={18} aria-hidden="true" /></Link></aside>
        <article className="editorial-copy" aria-label={page.title}>
          {page.sections.map((section, index) => <section key={section.id} id={section.id} className="editorial-section" aria-labelledby={`${section.id}-heading`}>
            <p className="editorial-section-index">{String(index + 1).padStart(2, "0")} /</p><h2 id={`${section.id}-heading`}>{section.title}</h2>
            {section.paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            {section.bullets && <ul className="editorial-checklist">{section.bullets.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul>}
            {section.steps && <ol className="editorial-steps">{section.steps.map((step, i) => <li key={step.title}><span className="editorial-step-number">{String(i + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>}
            {section.table && <div className="editorial-table-wrap" role="region" aria-label={section.title} tabIndex={0}><table><thead><tr>{section.table.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>}
            {section.links && <div className="editorial-section-links">{section.links.map(link => <Link key={link.href} to={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div>}
          </section>)}
          {Boolean(page.faqs?.length) && <section id="questions" className="editorial-faq" aria-labelledby="editorial-faq-title"><p className="studio-kicker">On en parle</p><h2 id="editorial-faq-title">Questions fréquentes</h2>{page.faqs!.map(faq => <details key={faq.question}><summary>{faq.question}<Plus size={18} aria-hidden="true" /></summary><div><p>{faq.answer}</p></div></details>)}</section>}
          {Boolean(page.sources?.length) && <section className="editorial-sources" aria-label="Sources et documentation"><h2>Pour approfondir</h2><p>Ces documentations complètent le guide. Les paramètres de ton projet se confirment avec le studio.</p><ul>{page.sources!.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul></section>}
        </article>
      </div>
      {page.related.length > 0 && <EditorialCards paths={page.related} />}
      <section className="editorial-cta"><div className="studio-width"><div><p className="studio-kicker">La suite s’écrit ensemble</p><h2>De la lecture<br />à la <em>première prise.</em></h2><p>Un morceau, une maquette ou une idée : raconte-nous où tu veux aller.</p></div><div className="studio-actions"><StudioLink to="/book">Préparer ma session</StudioLink><StudioLink to="/contact" variant="ghost">Une question au studio</StudioLink></div></div></section>
    </main><Footer />
  </div>;
}
