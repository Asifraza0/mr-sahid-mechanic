"use client";

import Link, { LinkProps } from "next/link";
import { ReactNode } from "react";
import { useRouter } from "next/navigation";

interface NavigationLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
}

export default function NavigationLink({
  href,
  children,
  className,
  ...props
}: NavigationLinkProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Ctrl / Cmd / middle click ko normal browser behavior rehne do
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    e.preventDefault();

    // Global loader show
    window.dispatchEvent(
      new Event("mr-sahid-navigation-start")
    );

    // Next.js client-side navigation
    router.push(href.toString());
  };

  return (
    <Link
      href={href}
      {...props}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Link>
  );
}