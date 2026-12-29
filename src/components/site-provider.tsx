"use client";

import { createContext, useContext } from "react";
import { HELLO, waLink } from "@/lib/format";
import type { SearchIndex, Settings } from "@/lib/types";

type Site = { settings: Settings; index: SearchIndex; wa: (text: string) => string };

const Ctx = createContext<Site | null>(null);

export function SiteProvider({ settings, index, children }: { settings: Settings; index: SearchIndex; children: React.ReactNode }) {
  const wa = (text: string) => waLink(settings.whatsappNumber, text);
  return <Ctx.Provider value={{ settings, index, wa }}>{children}</Ctx.Provider>;
}

export function useSite() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite hors de SiteProvider");
  return v;
}

export { HELLO };
