"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import JourneyMap from "@/components/JourneyMap";
import JourneyRail from "@/components/JourneyRail";
import { stageIndex } from "@/lib/journey";

const KEY = "eci-map-hidden";

/**
 * Persistent layout for /journey/*: the map (or rail) stays mounted while the
 * right-hand panel changes, so the traveller animates between stages and the
 * hidden/shown choice is kept as you move around.
 */
export default function JourneyShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const index = stageIndex(pathname.split("/")[2] ?? "");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      setHidden(window.localStorage.getItem(KEY) === "1");
    } catch {
      /* storage unavailable: keep the default */
    }
  }, []);

  const toggle = (value: boolean) => {
    setHidden(value);
    try {
      window.localStorage.setItem(KEY, value ? "1" : "0");
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="h-full shrink-0" aria-label="Journey map">
        {hidden ? (
          <JourneyRail activeIndex={index} onShow={() => toggle(false)} />
        ) : (
          <JourneyMap activeIndex={index} onHide={() => toggle(true)} />
        )}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-off">
        <Header />
        {children}
      </main>
    </div>
  );
}
