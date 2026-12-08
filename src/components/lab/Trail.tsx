"use client";

import { visit } from "@/lib/trail";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Records each page the visitor lands on, for the rooms' "back" links. Renders nothing. */
export default function Trail() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname) visit(pathname);
  }, [pathname]);
  return null;
}
