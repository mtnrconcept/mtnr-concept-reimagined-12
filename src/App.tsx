import { Component, Suspense, lazy, useEffect, type ReactNode } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import { TorchProvider, useTorch } from "./components/effects/TorchContext"
import { UVModeProvider, useUVMode } from "./components/effects/UVModeContext"
import { TorchToggle, recordArtistsVisit } from "./components/effects/TorchToggle"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import PageTransition from "./components/PageTransition"
import SeoHead from "./components/SeoHead"
import { getPageSeo } from "./lib/seo"
import { editorialPages } from "./content/studio-pages"

// The home page is ready immediately; booking, video and form dependencies only
// load when their routes are opened. UV secrets are an opt-in enhancement.
const Artists = lazy(() => import("./pages/Artists"))
const Contact = lazy(() => import("./pages/Contact"))
const WhatWeDo = lazy(() => import("./pages/WhatWeDo"))
const Book = lazy(() => import("./pages/Book"))
const NotFound = lazy(() => import("./pages/NotFound"))
const EditorialPage = lazy(() => import("./pages/EditorialPage"))
const Guides = lazy(() => import("./pages/Guides"))
const UVPageSecrets = lazy(() => import("./components/effects/UVPageSecrets"))

function RoutePending() {
  return <main id="main-content" className="studio-route-pending" aria-busy="true"
    style={{ minHeight: "70svh", padding: "calc(var(--studio-nav-height, 76px) + 72px) 8vw", color: "var(--studio-paper, #f2f0e9)" }}>
    <p className="studio-kicker" role="status">Le studio s’ouvre…</p>
  </main>
}

class RouteErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() { return { failed: true } }

  render() {
    if (!this.state.failed) return this.props.children
    if ("fallback" in this.props) return this.props.fallback
    return <main id="main-content" className="studio-route-pending"
      style={{ minHeight: "70svh", padding: "calc(var(--studio-nav-height, 76px) + 72px) 8vw", color: "var(--studio-paper, #f2f0e9)" }}>
      <h1>Cette page n’a pas pu se charger.</h1>
      <p>Vérifie ta connexion, puis réessaie.</p>
      <button type="button" className="studio-button studio-button--primary" onClick={() => window.location.reload()}>Réessayer</button>
    </main>
  }
}

function OptionalUVLayer() {
  const { uvMode } = useUVMode()
  const { isTorchActive } = useTorch()
  if (!uvMode || !isTorchActive) return null
  return <RouteErrorBoundary fallback={null}>
    <Suspense fallback={null}>
      <div id="uv-page-secrets-container" className="relative"><UVPageSecrets /></div>
    </Suspense>
  </RouteErrorBoundary>
}

function AppContent() {
  const location = useLocation()
  const pageName = getPageSeo(location.pathname).title

  useEffect(() => {
    recordArtistsVisit(location.pathname)
  }, [location.pathname])

  return <>
    <SeoHead />
    <div className="app-container">
      <Navbar />
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{pageName}</div>
      <div className="content-container">
        <PageTransition keyId={location.pathname}>
          <RouteErrorBoundary key={location.pathname}>
            <Suspense fallback={<RoutePending />}>
              <Routes location={location}>
                <Route caseSensitive path="/" element={<Home />} />
                <Route caseSensitive path="/what-we-do" element={<WhatWeDo />} />
                <Route caseSensitive path="/artists" element={<Artists />} />
                <Route caseSensitive path="/contact" element={<Contact />} />
                <Route caseSensitive path="/book" element={<Book />} />
                <Route caseSensitive path="/guides" element={<Guides />} />
                {editorialPages.map(page => <Route caseSensitive key={page.path} path={page.path} element={<EditorialPage page={page} />} />)}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </RouteErrorBoundary>
          <OptionalUVLayer />
        </PageTransition>
      </div>
    </div>
    <TorchToggle />
  </>
}

/** Shared tree: the build supplies StaticRouter; the browser supplies BrowserRouter. */
export const AppShell = () => <MotionConfig reducedMotion="user">
  <UVModeProvider>
    <TorchProvider>
      <AppContent />
    </TorchProvider>
  </UVModeProvider>
</MotionConfig>

const App = () => <BrowserRouter><AppShell /></BrowserRouter>

export default App
