
import { type ReactNode, useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { createSmokeEffect } from "@/lib/transitions";
import { OptimizedDisperseLogo } from "@/components/effects/OptimizedDisperseLogo";
import ElevatorTransition from "@/components/effects/ElevatorTransition";
import PageContentTransition from "@/components/PageContentTransition";

interface PageTransitionProps {
  children: ReactNode;
  keyId: string;
}

export default function PageTransition({
  children,
}: PageTransitionProps) {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const prevPathRef = useRef<string>(location.pathname);
  const isInitialMountRef = useRef<boolean>(true);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Ignorer le tout premier rendu
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      prevPathRef.current = location.pathname;
      return;
    }

    // Détecter les changements de route et activer la transition
    if (location.pathname !== prevPathRef.current) {
      if (!reduceMotion) setIsTransitioning(true);
      prevPathRef.current = location.pathname;
    }
  }, [location.pathname, reduceMotion]);

  const handleDisperseComplete = () => {
    console.log('Dispersion terminée, application de l\'effet de fumée');
    // OptimizedDisperseLogo a terminé la dispersion et attendu 500ms
    // Nous pouvons maintenant appliquer l'effet de fumée à la page
    if (contentRef.current) {
      createSmokeEffect(contentRef.current);
    }
    
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
    console.log('Transition d\'ascenseur terminée');
  };

  if (reduceMotion) return <>{children}</>;

  return (
    <>
      {/* Logo avec dispersion et callback de fin */}
      <OptimizedDisperseLogo onTransitionComplete={handleDisperseComplete} />

      {/* Effet d'ascenseur avec z-index ajusté pour rester sous la navbar */}
      <ElevatorTransition 
        isActive={isTransitioning}
        onAnimationComplete={handleTransitionComplete}
      >
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md flex items-center justify-center">
          <div className="text-white text-4xl font-bold">
            Transition en cours...
          </div>
        </div>
      </ElevatorTransition>

      {/* Utilisation du composant de transition */}
      <PageContentTransition>
        <motion.div
          ref={contentRef}
          className="page-content-wrapper"
          style={{
            perspective: "1400px",
            position: "relative",
            zIndex: 10
          }}
        >
          {children}
        </motion.div>
      </PageContentTransition>
    </>
  );
}
