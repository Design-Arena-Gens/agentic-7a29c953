"use client";

import { Headphones, LifeBuoy, Mail, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

const articles = [
  {
    title: "On-prem cluster onboarding checklist",
    summary:
      "Prepare data center prerequisites, configure load balancers, and bootstrap nodes with kubeadm.",
    href: "#",
  },
  {
    title: "Troubleshooting GitOps sync issues",
    summary:
      "Diagnose Argo CD sync failures, authentication drifts, and reconcile policy violations.",
    href: "#",
  },
  {
    title: "Designing high-availability control planes",
    summary:
      "Architect HA etcd, Kubernetes API load balancing, and infrastructure monitoring for resilience.",
    href: "#",
  },
];

export function DocumentationSupport() {
  return (
    <section id="docs" aria-labelledby="docs-heading" className="scroll-mt-32 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="docs-heading" className="text-xl font-semibold text-slate-900 md:text-2xl">
            Documentation &amp; Support
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Access best practices, platform walkthroughs, and 24/7 expert assistance.
          </p>
        </div>
        <Button size="sm" className="gap-2" type="button">
          <Zap size={16} aria-hidden />
          View release notes
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Knowledge base</CardTitle>
            <CardDescription>
              Curated technical documentation with platform-specific guidance.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {articles.map((article) => (
              <article
                key={article.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-primary/40 hover:bg-primary/5"
              >
                <h3 className="text-sm font-semibold text-slate-900">{article.title}</h3>
                <p className="mt-2 text-xs text-slate-500">{article.summary}</p>
                <Button variant="ghost" size="sm" className="mt-3 px-0 text-primary" type="button">
                  Read article
                </Button>
              </article>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Support channels</CardTitle>
            <CardDescription>
              Reach our SRE desk via the channel that fits your workflow.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Headphones size={20} aria-hidden className="text-primary" />
              <div>
                <p className="font-semibold text-slate-900">PagerDuty</p>
                <p className="text-xs text-slate-500">
                  Engage the on-call engineer for production-impacting events.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <Mail size={20} aria-hidden className="text-primary" />
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p className="text-xs text-slate-500">
                  support@kubesense.io (response within 2 business hours).
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <LifeBuoy size={20} aria-hidden className="text-primary" />
              <div>
                <p className="font-semibold text-slate-900">Slack connect</p>
                <p className="text-xs text-slate-500">
                  Real-time collaboration with our platform specialists.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Learning resources</CardTitle>
            <CardDescription>
              Structured enablement to help teams adopt platform capabilities.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-900">Workshops</h3>
              <p className="mt-2 text-xs text-slate-500">
                Weekly architect-led sessions on GitOps workflows, observability, and security posture.
              </p>
              <Button variant="ghost" size="sm" className="mt-3 px-0 text-primary" type="button">
                Reserve spot
              </Button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-900">API reference</h3>
              <p className="mt-2 text-xs text-slate-500">
                Comprehensive REST and GraphQL APIs for integrating KubeSense with your tooling.
              </p>
              <Button variant="ghost" size="sm" className="mt-3 px-0 text-primary" type="button">
                Explore APIs
              </Button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-900">Release webinars</h3>
              <p className="mt-2 text-xs text-slate-500">
                Deep dives into new capabilities with product Q&amp;A sessions.
              </p>
              <Button variant="ghost" size="sm" className="mt-3 px-0 text-primary" type="button">
                Register
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
