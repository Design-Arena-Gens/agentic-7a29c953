"use client";

import Link from "next/link";
import {
  Bell,
  BookOpen,
  Github,
  HelpCircle,
  Search,
  Settings,
} from "lucide-react";
import { Tooltip } from "../ui/tooltip";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="#overview"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-semibold">
            KS
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 leading-none">
              KubeSense
            </p>
            <p className="text-xs text-slate-500 leading-tight">
              On-prem Kubernetes control plane
            </p>
          </div>
        </Link>
        <div className="hidden flex-1 items-center gap-4 md:flex">
          <div className="relative flex-1 max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Search clusters, workloads, pipelines..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              aria-label="Search the platform"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Tooltip content="Platform documentation">
            <Link
              href="#docs"
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <BookOpen size={18} aria-hidden />
              <span className="sr-only">Documentation</span>
            </Link>
          </Tooltip>
          <Tooltip content="Open support center">
            <Link
              href="#docs"
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <HelpCircle size={18} aria-hidden />
              <span className="sr-only">Support</span>
            </Link>
          </Tooltip>
          <Tooltip content="View notifications">
            <button
              type="button"
              className="relative rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Bell size={18} aria-hidden />
              <span className="sr-only">Notifications</span>
              <span className="absolute right-1 top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-white">
                3
              </span>
            </button>
          </Tooltip>
          <Tooltip content="Platform settings">
            <button
              type="button"
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Settings size={18} aria-hidden />
              <span className="sr-only">Settings</span>
            </button>
          </Tooltip>
          <Tooltip content="View GitOps repository">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Github size={18} aria-hidden />
              <span className="sr-only">GitHub</span>
            </a>
          </Tooltip>
          <button
            type="button"
            className="ml-2 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:border-primary/40 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
              JD
            </span>
            <span className="hidden pr-1 text-left md:block">
              <span className="block leading-tight text-slate-900">Jane Doe</span>
              <span className="text-xs text-slate-500">Platform Admin</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
