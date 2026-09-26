"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { authHref, currentDestination } from "@/lib/auth-navigation";

export default function AuthActionLink({ children, intent, next, className, onContinue }: {
  children: ReactNode; intent?: string; next?: string; className?: string; onContinue?: () => void;
}) {
  const pathname = usePathname();
  return <Link href={authHref(next || pathname, intent)} className={className} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onContinue?.();
    window.location.assign(authHref(next || currentDestination(), intent));
  }}>{children}</Link>;
}
