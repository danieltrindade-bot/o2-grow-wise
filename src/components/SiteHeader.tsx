import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/60 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_-1px_0_rgb(255_255_255/0.04)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-4">
        <a href="/" className="flex items-center">
          <img src="/logo-o2-white.png" alt="O2 Inc" className="h-8" />
        </a>
      </div>
    </header>
  );
}

export function ScrollToTop() {
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname]);
  return null;
}