import { useEffect, useRef } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Navbar from "../components/partials/Navbar";
import Sidebar from "../components/partials/Sidebar";
import type { MainLayoutProps } from "../types/type";
import { useLocation } from "react-router-dom";

const MainLayout = ({ children }: MainLayoutProps) => {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isDashboardPanel =
    pathname.startsWith("/admin") || pathname.startsWith("/superadmin");

  useEffect(() => {
    if (isDashboardPanel && mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [isDashboardPanel, pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-screen bg-[#090C09] text-[#F1F4EF]">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar />
          <main ref={mainRef} className="min-w-0 flex-1 overflow-auto">
            {isDashboardPanel ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={pathname}
                  className="panel-content"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={pathname}
                  className="h-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            )}
          </main>
        </div>
      </div>
    </MotionConfig>
  );
};

export default MainLayout;
