"use client";

import { usePathname } from "next/navigation";
import { links } from "@/lib/data";

/**
 * The header links point at home-page sections from every route. On other
 * pages those fragment targets do not exist, which makes the links look
 * broken to assistive tech and audits even though the navigation works.
 * Rendering the empty targets off the home page keeps the links valid.
 */
export default function SectionAnchors() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <div aria-hidden className="sr-only">
      {links
        .filter((link) => link.href.startsWith("#"))
        .map((link) => (
          <span key={link.href} id={link.href.slice(1)} />
        ))}
    </div>
  );
}
