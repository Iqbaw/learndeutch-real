"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { useAppStore, useHydrated } from "@/lib/store";

/**
 * Phones only: people who already started, or who open the installed app, skip
 * the landing. The inline script on `/` marks <html data-enter-app> before first
 * paint so they never see it flash; this component performs the navigation.
 */
export function EntryGate() {
  const router = useRouter();
  const hydrated = useHydrated();
  const started = useAppStore((s) => Boolean(s.profile));
  const introCompleted = useAppStore((s) => s.introCompleted);

  useEffect(() => {
    if (!hydrated) return;
    const installed = window.matchMedia("(display-mode: standalone)").matches;
    const target = started ? "/dashboard" : introCompleted ? "/login" : installed ? "/onboarding" : null;
    const root = document.documentElement;
    if (!target) {
      root.removeAttribute("data-enter-app");
      return;
    }
    root.setAttribute("data-enter-app", "");
    const phone = window.matchMedia("(max-width: 767px)");
    const route = () => {
      if (phone.matches) router.replace(target);
    };
    route();
    phone.addEventListener("change", route);
    return () => phone.removeEventListener("change", route);
  }, [hydrated, started, introCompleted, router]);

  return <div className="entry-loading" role="status"><Logo className="h-16 w-16" /><span>Dein nächster Schritt.</span><span className="sr-only">Menyiapkan ruang belajarmu</span></div>;
}
