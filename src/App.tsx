import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { useThemeSync } from "@/hooks/useTheme";

const Home = lazy(() => import("@/pages/Home"));
const Simulation = lazy(() => import("@/pages/Simulation"));
const Results = lazy(() => import("@/pages/Results"));
const Visualization = lazy(() => import("@/pages/Visualization"));
const About = lazy(() => import("@/pages/About"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const History = lazy(() => import("@/pages/History"));

function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <ShoppingCart className="h-6 w-6 animate-pulse text-market dark:text-market-dark" />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <Suspense fallback={<RouteLoader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/simulation" element={<PageTransition><Simulation /></PageTransition>} />
          <Route path="/results" element={<PageTransition><Results /></PageTransition>} />
          <Route path="/visualization" element={<PageTransition><Visualization /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
          <Route path="/history" element={<PageTransition><History /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-5 py-32 text-center">
      <h1 className="font-display text-4xl font-semibold">404</h1>
      <p className="text-ink-soft dark:text-ink-soft-dark">
        This aisle doesn't exist. Head back to the shelf.
      </p>
    </div>
  );
}

export default function App() {
  useThemeSync();

  return (
    <BrowserRouter>
      <TooltipProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </TooltipProvider>
    </BrowserRouter>
  );
}
