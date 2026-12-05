import { Component, Suspense, lazy, useEffect, type ReactNode } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import { TorchProvider, useTorch } from "./components/effects/TorchContext"
import { UVModeProvider, useUVMode } from "./components/effects/UVModeContext"
import { TorchToggle, recordArtistsVisit } from "./components/effects/TorchToggle"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import PageTransition from "./components/PageTransition"

// The home page is ready immediately; booking, video and form dependencies only
// load when their routes are opened. UV secrets are an opt-in enhancement.
const Artists = lazy(() => import("./pages/Artists"))
const Contact = lazy(() => import("./pages/Contact"))
const WhatWeDo = lazy(() => import("./pages/WhatWeDo"))
const Book = lazy(() => import("./pages/Book"))
const NotFound = lazy(() => import("./pages/NotFound"))
const UVPageSecrets = lazy(() => import("./components/effects/UVPageSecrets"))

const routeNames: Record<string, string> = {
  "/": "Studio indépendant · Genève / France",
  "/what-we-do": "Le studio et les prestations",
  "/artists": "Les artistes de la Cave",
  "/contact": "Contacter le studio",
  "/book": "Préparer une session",
}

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
  const pageName = routeNames[location.pathname] ?? "Page introuvable"

  useEffect(() => {
    recordArtistsVisit(location.pathname)
    document.title = `MTNR Studio | ${pageName}`
  }, [location.pathname, pageName])

  return <>
    <div className="app-container">
      <Navbar />
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{pageName}</div>
      <div className="content-container">
        <PageTransition keyId={location.pathname}>
          <RouteErrorBoundary key={location.pathname}>
            <Suspense fallback={<RoutePending />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/what-we-do" element={<WhatWeDo />} />
                <Route path="/artists" element={<Artists />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/book" element={<Book />} />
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

const App = () => <MotionConfig reducedMotion="user">
  <UVModeProvider>
    <TorchProvider>
      <BrowserRouter><AppContent /></BrowserRouter>
    </TorchProvider>
  </UVModeProvider>
</MotionConfig>

export default App
