"use client";

import { GitCommit, GitPullRequestArrow, RefreshCcw, Shield, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tooltip } from "../ui/tooltip";

const manifests = [
  {
    path: "clusters/metro-east/apps/payment-service/deployment.yaml",
    drift: "+2 replicas",
    syncStatus: "In Sync",
    lastCommit: {
      hash: "c9f1e3a",
      author: "alex.nguyen",
      message: "Increase payment service replicas to handle quarter-end load",
      time: "2 hours ago",
    },
  },
  {
    path: "clusters/core-hpc/infra/storage-class.yaml",
    drift: "Plan pending",
    syncStatus: "Out of Sync",
    lastCommit: {
      hash: "a41b91d",
      author: "platform-automation",
      message: "Add NVMe pool for HPC workloads",
      time: "4 hours ago",
    },
  },
  {
    path: "clusters/edge-01/network/ingress.yaml",
    drift: "TLS renewal due",
    syncStatus: "In Sync",
    lastCommit: {
      hash: "f7d82bd",
      author: "carla.lee",
      message: "Rotate LetsEncrypt certificates",
      time: "1 day ago",
    },
  },
];

const policies = [
  {
    name: "Namespace guardrails",
    description: "Prevent workloads from using restricted namespaces or host networking.",
  },
  {
    name: "Image provenance",
    description: "Require all images to be signed via Cosign before deployment.",
  },
  {
    name: "Resource quotas",
    description: "Enforce CPU, memory, and storage quotas per tenant namespace.",
  },
];

export function ConfigManagement() {
  return (
    <section
      id="config"
      aria-labelledby="config-heading"
      className="scroll-mt-32 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="config-heading" className="text-xl font-semibold text-slate-900 md:text-2xl">
            Configuration Management
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            GitOps-driven source of truth for manifests, policies, and secrets with drift detection.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2" type="button">
            <RefreshCcw size={16} aria-hidden />
            Sync all
          </Button>
          <Button size="sm" className="gap-2" type="button">
            <GitPullRequestArrow size={16} aria-hidden />
            Open merge queue
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Manifest inventory</CardTitle>
            <CardDescription>
              Track drift and synchronization across Git repositories and target clusters.
            </CardDescription>
          </div>
          <Tooltip content="Generate a pull request with aggregated drift remediations.">
            <Button size="sm" variant="ghost" className="gap-2" type="button">
              <Sparkles size={16} aria-hidden />
              Auto remediate
            </Button>
          </Tooltip>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Manifest
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Drift
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Sync status
                </th>
                <th scope="col" className="py-3 font-semibold">
                  Last commit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {manifests.map((manifest) => (
                <tr key={manifest.path} className="hover:bg-slate-50">
                  <th scope="row" className="py-4 pr-6 text-left font-medium text-slate-900">
                    <code className="rounded bg-slate-100 px-2 py-1 text-xs">{manifest.path}</code>
                  </th>
                  <td className="py-4 pr-6 text-sm">{manifest.drift}</td>
                  <td className="py-4 pr-6">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor:
                          manifest.syncStatus === "In Sync" ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.12)",
                        color:
                          manifest.syncStatus === "In Sync" ? "rgb(5,122,85)" : "rgb(217,119,6)",
                      }}
                    >
                      <Shield size={14} aria-hidden />
                      {manifest.syncStatus}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex flex-col gap-1 text-xs text-slate-500">
                      <span className="font-semibold text-slate-900">{manifest.lastCommit.message}</span>
                      <span className="flex items-center gap-2">
                        <GitCommit size={14} aria-hidden />
                        {manifest.lastCommit.hash} · {manifest.lastCommit.author}
                      </span>
                      <span>{manifest.lastCommit.time}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Policy bundles</CardTitle>
          <CardDescription>OPA Gatekeeper policies aligned to compliance controls.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {policies.map((policy) => (
            <div key={policy.name} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-sm font-semibold text-slate-900">{policy.name}</p>
              <p className="mt-2 text-xs text-slate-500">{policy.description}</p>
              <Button variant="ghost" size="sm" className="mt-3 gap-2 px-2 text-primary" type="button">
                <Shield size={14} aria-hidden />
                View constraints
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
