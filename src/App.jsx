import React, { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import ProgressHeader from "./components/ProgressHeader";
import { LearningProvider } from "./context/LearningContext";
import ActivityPage from "./pages/ActivityPage";
import ChoicePage from "./pages/ChoicePage";
import ContentPage from "./pages/ContentPage";
import HomePage from "./pages/HomePage";

const fadeSlide = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};

export default function App() {
  return (
    <BrowserRouter>
      <LearningProvider>
        <AppShell />
      </LearningProvider>
    </BrowserRouter>
  );
}

function AppShell() {
  const location = useLocation();

  const currentStep = useMemo(() => {
    switch (location.pathname) {
      case "/":
        return 1;
      case "/escolha":
        return 2;
      case "/conteudo":
        return 3;
      case "/atividade":
        return 4;
      default:
        return 1;
    }
  }, [location.pathname]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center gap-6 px-5 py-8 sm:px-8">
      <ProgressHeader currentStep={currentStep} />

      <section className="relative w-full overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-6 shadow-glow backdrop-blur sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lilacSoft/70 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-mintSoft/80 blur-xl" />

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={fadeSlide}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.28 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/escolha" element={<ChoicePage />} />
              <Route path="/conteudo" element={<ContentPage />} />
              <Route path="/atividade" element={<ActivityPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}
