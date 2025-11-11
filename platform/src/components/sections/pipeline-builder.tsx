"use client";

import * as React from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowRight, CheckCircle2, GitBranchPlus, Link2, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Tooltip } from "../ui/tooltip";
import clsx from "clsx";

interface Stage {
  id: string;
  name: string;
  type: "Build" | "Security" | "Deploy" | "Verification";
  description: string;
  integration?: string;
}

const blueprintStages: Stage[] = [
  {
    id: "s1",
    name: "Container Build",
    type: "Build",
    description: "Build container image using Dockerfile directives and caching layers.",
    integration: "Jenkins",
  },
  {
    id: "s2",
    name: "Security Scan",
    type: "Security",
    description: "Run vulnerability scans via Trivy and sign artifacts with Cosign.",
    integration: "Trivy",
  },
  {
    id: "s3",
    name: "Staging Deploy",
    type: "Deploy",
    description: "Promote manifests to staging environment with canary release.",
    integration: "Argo CD",
  },
  {
    id: "s4",
    name: "Automated Verification",
    type: "Verification",
    description: "Execute smoke suites and synthetic tests before production rollout.",
    integration: "K6",
  },
];

const palette: Record<Stage["type"], string> = {
  Build: "bg-blue-100 text-blue-700",
  Security: "bg-rose-100 text-rose-700",
  Deploy: "bg-emerald-100 text-emerald-700",
  Verification: "bg-amber-100 text-amber-700",
};

export function PipelineBuilder() {
  const [stages, setStages] = React.useState<Stage[]>(blueprintStages);

  const addStage = () => {
    const id = `stage-${Date.now()}`;
    setStages((prev) => [
      ...prev,
      {
        id,
        name: "Manual Approval",
        type: "Verification",
        description:
          "Gate production by requiring multi-party approval from platform leads.",
        integration: "ServiceNow",
      },
    ]);
  };

  return (
    <section
      id="pipelines"
      aria-labelledby="pipeline-builder-heading"
      className="scroll-mt-32 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            id="pipeline-builder-heading"
            className="text-xl font-semibold text-slate-900 md:text-2xl"
          >
            Deployment Pipeline Builder
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Compose GitOps-friendly workflows that integrate CI/CD tooling and policy gates.
          </p>
        </div>
        <Button onClick={addStage} type="button" className="inline-flex items-center gap-2">
          <Plus size={16} aria-hidden />
          Append Stage
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <CardTitle>Workflow Designer</CardTitle>
            <CardDescription>
              Drag-and-drop inspired layout for visualizing deployment orchestration.
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2" type="button">
            <GitBranchPlus size={16} aria-hidden />
            Commit blueprint
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs.Root defaultValue="blueprint" orientation="horizontal" className="space-y-4">
            <Tabs.List className="flex flex-wrap items-center gap-2 rounded-2xl bg-slate-100 p-1">
              <Tabs.Trigger
                value="blueprint"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow"
              >
                Visual Blueprint
              </Tabs.Trigger>
              <Tabs.Trigger
                value="integrations"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow"
              >
                Integrations
              </Tabs.Trigger>
              <Tabs.Trigger
                value="history"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow"
              >
                Promotion History
              </Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="blueprint" className="space-y-5 focus:outline-none">
              <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-label="Pipeline stages">
                {stages.map((stage, index) => (
                  <li key={stage.id} className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase text-slate-400">
                          Stage {index + 1}
                        </p>
                        <h3 className="text-base font-semibold text-slate-900">{stage.name}</h3>
                        <p
                          className={clsx(
                            "mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
                            palette[stage.type],
                          )}
                        >
                          {stage.type}
                        </p>
                      </div>
                      <Tooltip content={`Integrated with ${stage.integration}`}>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {stage.integration}
                        </span>
                      </Tooltip>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{stage.description}</p>
                    {index < stages.length - 1 ? (
                      <ArrowRight
                        aria-hidden
                        className="absolute -right-3 top-1/2 hidden h-6 w-6 translate-x-1/2 -translate-y-1/2 text-slate-300 md:block"
                      />
                    ) : null}
                  </li>
                ))}
              </ol>
            </Tabs.Content>
            <Tabs.Content value="integrations" className="focus:outline-none">
              <div className="grid gap-4 md:grid-cols-2">
                {Array.from(
                  new Set(stages.map((stage) => stage.integration ?? "Custom")),
                ).map((integration) => (
                  <div
                    key={integration}
                    className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-slate-900">{integration}</h3>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                        <CheckCircle2 size={14} aria-hidden />
                        Connected
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">
                      Webhook-driven automation with signed commits and artifact traceability.
                    </p>
                    <Button size="sm" variant="ghost" className="justify-start gap-2" type="button">
                      <Link2 size={14} aria-hidden />
                      Manage connection
                    </Button>
                  </div>
                ))}
              </div>
            </Tabs.Content>
            <Tabs.Content value="history" className="focus:outline-none">
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <span className="font-semibold text-slate-900">v2024.18.0</span> promoted to{" "}
                  <span className="font-semibold text-slate-900">production</span> via Argo CD.
                  Change approved by{" "}
                  <span className="font-semibold text-slate-900">platform-admin</span>.
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <span className="font-semibold text-slate-900">v2024.17.2</span> rolled back after
                  verification failed. Diagnostics attached to ServiceNow ticket INC-2382.
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <span className="font-semibold text-slate-900">v2024.17.0</span> passed smoke
                  tests and was promoted to staging within 8 minutes of merge.
                </li>
              </ul>
            </Tabs.Content>
          </Tabs.Root>
        </CardContent>
      </Card>
    </section>
  );
}
