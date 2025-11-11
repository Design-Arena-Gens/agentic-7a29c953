"use client";

import * as React from "react";
import { ArrowRight, Layers, Plus, RefreshCw, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Dialog } from "../ui/dialog";
import { Progress } from "../ui/progress";
import clsx from "clsx";

type ClusterStatus = "Healthy" | "Scaling" | "Upgrading" | "Warning";

interface Cluster {
  id: string;
  name: string;
  version: string;
  nodes: number;
  status: ClusterStatus;
  region: string;
}

const initialClusters: Cluster[] = [
  {
    id: "metro-east",
    name: "Metro East",
    version: "v1.30.4",
    nodes: 42,
    status: "Healthy",
    region: "Chicago DC",
  },
  {
    id: "core-hpc",
    name: "Core HPC",
    version: "v1.29.7",
    nodes: 28,
    status: "Upgrading",
    region: "Research Lab",
  },
  {
    id: "edge-01",
    name: "Edge POP 01",
    version: "v1.28.12",
    nodes: 16,
    status: "Scaling",
    region: "Denver Edge",
  },
];

const statusColor: Record<ClusterStatus, string> = {
  Healthy: "bg-green-100 text-green-700",
  Scaling: "bg-blue-100 text-blue-700",
  Upgrading: "bg-amber-100 text-amber-700",
  Warning: "bg-red-100 text-red-700",
};

export function ClusterManagement() {
  const [clusters, setClusters] = React.useState(initialClusters);
  const [upgradeState, setUpgradeState] = React.useState<Record<string, number>>({
    "core-hpc": 62,
  });

  const handleAddCluster = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "New Cluster");
    const region = String(form.get("region") ?? "Unknown");
    const version = String(form.get("version") ?? "v1.30.0");
    const nodes = Number(form.get("nodes") ?? 6);
    setClusters((prev) => [
      {
        id: `${name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
        name,
        region,
        version,
        nodes,
        status: "Healthy",
      },
      ...prev,
    ]);
    (event.target as HTMLFormElement).reset();
  };

  const handleScale = (id: string, delta: number) => {
    setClusters((prev) =>
      prev.map((cluster) =>
        cluster.id === id
          ? {
              ...cluster,
              nodes: Math.max(cluster.nodes + delta, 1),
              status: "Scaling",
            }
          : cluster,
      ),
    );
    window.setTimeout(() => {
      setClusters((current) =>
        current.map((cluster) =>
          cluster.id === id
            ? {
                ...cluster,
                status: "Healthy",
              }
            : cluster,
        ),
      );
    }, 2200);
  };

  const handleUpgrade = (id: string) => {
    setClusters((prev) =>
      prev.map((cluster) =>
        cluster.id === id
          ? {
              ...cluster,
              status: "Upgrading",
            }
          : cluster,
      ),
    );
    setUpgradeState((prev) => ({ ...prev, [id]: 0 }));

    const tick = () => {
      setUpgradeState((prev) => {
        const next = Math.min((prev[id] ?? 0) + 18, 100);
        if (next >= 100) {
          setClusters((current) =>
            current.map((cluster) =>
              cluster.id === id
                ? {
                    ...cluster,
                    status: "Healthy",
                    version: "v1.31.0",
                  }
                : cluster,
            ),
          );
        }
        return { ...prev, [id]: next };
      });
    };

    const interval = window.setInterval(() => {
      tick();
    }, 600);

    window.setTimeout(() => {
      window.clearInterval(interval);
      setUpgradeState((prev) => ({ ...prev, [id]: 100 }));
    }, 3600);
  };

  return (
    <section
      id="clusters"
      aria-labelledby="clusters-heading"
      className="scroll-mt-32 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="clusters-heading" className="text-xl font-semibold text-slate-900 md:text-2xl">
            Cluster Management
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Govern lifecycle actions for bare-metal and virtualized Kubernetes clusters.
          </p>
        </div>
        <Dialog
          title="Provision a new cluster"
          description="Define deployment details for a new on-premise cluster. All fields are required."
          trigger={
            <Button size="md" variant="primary" className="inline-flex items-center gap-2">
              <Plus size={16} aria-hidden />
              Add Cluster
            </Button>
          }
        >
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              handleAddCluster(event);
              const closeButton = (event.currentTarget.parentElement?.parentElement?.querySelector(
                "[data-radix-dialog-close]",
              ) ?? null) as HTMLButtonElement | null;
              closeButton?.click();
            }}
          >
            <label className="text-sm font-medium text-slate-700">
              Cluster name
              <input
                required
                name="name"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="Production West"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Region / Data center
              <input
                required
                name="region"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="Phoenix DC"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Kubernetes version
              <input
                required
                name="version"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="v1.30.4"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Worker node count
              <input
                required
                type="number"
                name="nodes"
                min={3}
                defaultValue={12}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="12"
              />
            </label>
            <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
              KubeSense will provision the control plane with HA etcd, bootstrap worker nodes using
              your selected image, and register the cluster to GitOps sync.
            </p>
            <div className="flex justify-end gap-2">
              <Button type="reset" variant="ghost">
                Cancel
              </Button>
              <Button type="submit">
                <Save size={16} aria-hidden />
                Provision Cluster
              </Button>
            </div>
          </form>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <CardTitle>Fleet Overview</CardTitle>
            <CardDescription>
              Keep clusters compliant, patched, and right-sized for workload demands.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-medium">
              <Layers size={14} aria-hidden />
              {clusters.length} clusters
            </span>
            <span className="rounded-full bg-green-100 px-3 py-1 font-semibold text-green-700">
              87% compliant
            </span>
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Cluster
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Region
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Version
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Nodes
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Status
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {clusters.map((cluster) => (
                <tr key={cluster.id} className="align-middle hover:bg-slate-50">
                  <th scope="row" className="py-4 pr-6 text-slate-900">
                    {cluster.name}
                  </th>
                  <td className="py-4 pr-6">{cluster.region}</td>
                  <td className="py-4 pr-6">{cluster.version}</td>
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-2">
                      <span>{cluster.nodes}</span>
                      <div className="inline-flex rounded-full border border-slate-200">
                        <button
                          type="button"
                          onClick={() => handleScale(cluster.id, -2)}
                          className="h-8 w-8 rounded-l-full text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          aria-label={`Scale down ${cluster.name}`}
                        >
                          –
                        </button>
                        <button
                          type="button"
                          onClick={() => handleScale(cluster.id, 2)}
                          className="h-8 w-8 rounded-r-full text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                          aria-label={`Scale up ${cluster.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 pr-6">
                    <span
                      className={clsx(
                        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs",
                        statusColor[cluster.status],
                      )}
                    >
                      <span
                        aria-hidden
                        className={clsx(
                          "h-2 w-2 rounded-full",
                          cluster.status === "Healthy" && "bg-green-600",
                          cluster.status === "Scaling" && "bg-blue-600",
                          cluster.status === "Upgrading" && "bg-amber-500",
                          cluster.status === "Warning" && "bg-red-600",
                        )}
                      />
                      {cluster.status}
                    </span>
                    {cluster.status === "Upgrading" ? (
                      <div className="mt-2">
                        <Progress value={upgradeState[cluster.id] ?? 0} />
                        <p className="mt-1 text-xs text-slate-500">
                          Applying control-plane patches…
                        </p>
                      </div>
                    ) : null}
                  </td>
                  <td className="py-4 pr-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        type="button"
                        onClick={() => handleUpgrade(cluster.id)}
                        className="gap-1"
                      >
                        <RefreshCw size={14} aria-hidden />
                        Upgrade
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        type="button"
                        className="gap-1 text-primary hover:text-primary"
                      >
                        Details
                        <ArrowRight size={14} aria-hidden />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </section>
  );
}
