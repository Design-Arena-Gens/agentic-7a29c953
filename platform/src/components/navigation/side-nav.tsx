"use client";

import * as React from "react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import clsx from "clsx";
import Link from "next/link";

const items = [
  { href: "#overview", label: "Dashboard" },
  { href: "#clusters", label: "Clusters" },
  { href: "#pipelines", label: "Pipeline Builder" },
  { href: "#monitoring", label: "Monitoring & Logging" },
  { href: "#rbac", label: "RBAC" },
  { href: "#config", label: "Config Management" },
  { href: "#registry", label: "Container Registry" },
  { href: "#docs", label: "Documentation & Support" },
];

export function SideNav() {
  const [active, setActive] = React.useState(items[0].href);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      {
        threshold: 0.4,
      },
    );

    items.forEach((item) => {
      const element = document.querySelector(item.href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside aria-label="Primary navigation" className="hidden w-64 shrink-0 lg:block">
      <ScrollArea.Root className="h-[calc(100vh-160px)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
        <ScrollArea.Viewport className="h-full p-4">
          <nav className="space-y-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                  active === item.href && "bg-primary/10 text-primary",
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden
                  className={clsx(
                    "h-2 w-2 rounded-full bg-transparent transition",
                    active === item.href && "bg-primary",
                  )}
                />
              </Link>
            ))}
          </nav>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar
          className="flex touch-none select-none bg-slate-100 px-1 py-1"
          orientation="vertical"
        >
          <ScrollArea.Thumb className="relative flex-1 rounded-full bg-slate-300" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </aside>
  );
}
