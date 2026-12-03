"use client";
import { usePathname } from "next/navigation";
import Splash from "./Splash";
import { SiteDataProvider } from "./SiteData";

// The public site gets its opening screen and live content; the admin area (/admin and /review) does not.
export default function SiteShell({ children }) {
  const path = usePathname();
  if (["/admin", "/review"].some((p) => path === p || path.startsWith(p + "/"))) return children;
  return (
    <SiteDataProvider>
      <Splash />
      {children}
    </SiteDataProvider>
  );
}
