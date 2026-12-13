"use client";

import Link from "next/link";
import { createContext, useContext, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";

const PreviewTheme = createContext(false);

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("pageshow", update);
  };
}

export function PreviewLinks({ children }: { children: ReactNode }) {
  const dark = useSyncExternalStore(subscribe, () => new URLSearchParams(location.search).get("theme") === "dark", () => false);
  return <PreviewTheme.Provider value={dark}>{children}</PreviewTheme.Provider>;
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export default function SiteLink({ href, ...props }: Props) {
  const dark = useContext(PreviewTheme);
  const current = useSyncExternalStore(subscribe, () => href === "" ? location.pathname + location.search + location.hash : "", () => "");
  if (!href) return <Link href={current || "#"} {...props} onClick={e => e.preventDefault()} />;
  if (dark && href.startsWith("/")) {
    const [page, anchor] = href.split("#");
    const themed = page + (page.includes("?") ? "&" : "?") + "theme=dark" + (anchor ? "#" + anchor : "");
    return <Link href={themed} {...props} />;
  }
  return <Link href={href} {...props} />;
}
