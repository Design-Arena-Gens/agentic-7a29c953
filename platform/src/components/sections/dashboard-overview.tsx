"use client";

import { ArrowUpRight, Cpu, HardDrive, Server, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { Tooltip } from "../ui/tooltip";

const resources = [
  {
    name: "CPU Utilization",
    value: 64,
    change: "+6.2%",
    icon: Cpu,
    description: "Average consumption across all nodes in the past hour.",
    usage: "96 vCPUs of 150 allocated",
  },
  {
    name: "Memory Utilization",
    value: 58,
    change: "+2.3%",
    icon: Server,
    description: "Memory allocation including cache pressure and swap usage.",
    usage: "784 GiB of 1.3 TiB provisioned",
  },
  {
    name: "Storage Consumption",
    value: 71,
    change: "+1.1%",
    icon: HardDrive,
    description:
      "Storage across persistent volumes with compression and replication factored in.",
    usage: "182 TiB of 256 TiB available",
  },
];

const applications = [
  {
    name: "payment-service",
    namespace: "finance",
    version: "v2.4.7",
    status: "Healthy",
    uptime: "27d",
  },
  {
    name: "inventory-api",
    namespace: "supply-chain",
    version: "v1.8.1",
    status: "Degraded",
    uptime: "5d",
  },
  {
    name: "ml-serving",
    namespace: "ai-labs",
    version: "v0.9.12",
    status: "Scaling",
    uptime: "12h",
  },
  {
    name: "portal-web",
    namespace: "customer",
    version: "v3.2.0",
    status: "Healthy",
    uptime: "43d",
  },
];

export function DashboardOverview() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-32">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1
            id="overview-heading"
            className="text-2xl font-semibold text-slate-900 md:text-3xl"
          >
            Operations Control Center
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Observe cluster health, utilization, and workload performance across your on-prem fleet.
          </p>
        </div>
        <Tooltip content="Cluster health pulse based on SLO thresholds.">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-card">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
              <TrendingUp aria-hidden />
            </span>
            <div className="text-sm">
              <span className="text-xs font-semibold uppercase text-slate-500">
                Cluster Pulse
              </span>
              <p className="font-semibold text-slate-900">
                Stable
                <span className="ml-2 text-xs font-medium text-green-600">+99.96% uptime</span>
              </p>
            </div>
          </div>
        </Tooltip>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource) => (
          <Card key={resource.name}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{resource.name}</CardTitle>
                <CardDescription>{resource.description}</CardDescription>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <resource.icon size={20} aria-hidden />
              </span>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold text-slate-900">{resource.value}%</p>
                <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                  <ArrowUpRight size={14} aria-hidden />
                  {resource.change}
                </span>
              </div>
              <Progress value={resource.value} aria-label={`${resource.name} usage`} />
              <p className="text-xs font-medium text-slate-500">{resource.usage}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <CardTitle>Deployed Applications</CardTitle>
            <CardDescription>
              High-signal view of workloads aggregated across namespaces.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">Healthy</span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
              Degraded
            </span>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">Scaling</span>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
            <caption className="sr-only">
              List of deployed applications with status and uptime
            </caption>
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Application
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Namespace
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Version
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Status
                </th>
                <th scope="col" className="py-3 text-right font-semibold">
                  Uptime
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.map((app) => (
                <tr key={app.name} className="hover:bg-slate-50 focus-within:bg-slate-50">
                  <th scope="row" className="py-3 pr-4 font-medium text-slate-900">
                    {app.name}
                  </th>
                  <td className="py-3 pr-4 text-slate-600">{app.namespace}</td>
                  <td className="py-3 pr-4 text-slate-600">{app.version}</td>
                  <td className="py-3 pr-4">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
                      data-status={app.status}
                    >
                      <span
                        aria-hidden
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            app.status === "Healthy"
                              ? "#16a34a"
                              : app.status === "Scaling"
                                ? "#2563eb"
                                : "#f59e0b",
                        }}
                      />
                      {app.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-medium text-slate-600">{app.uptime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </section>
  );
}
