"use client";

import { Box, Download, PackageOpen, Upload } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tooltip } from "../ui/tooltip";

const repositories = [
  {
    name: "payment-service",
    latestTag: "v2.4.7",
    size: "612 MB",
    vulnerabilities: 0,
    pulls: "18.4k",
  },
  {
    name: "inventory-api",
    latestTag: "v1.8.1",
    size: "488 MB",
    vulnerabilities: 3,
    pulls: "11.2k",
  },
  {
    name: "ml-serving",
    latestTag: "v0.9.12",
    size: "1.1 GB",
    vulnerabilities: 1,
    pulls: "8.9k",
  },
  {
    name: "portal-web",
    latestTag: "v3.2.0",
    size: "324 MB",
    vulnerabilities: 0,
    pulls: "22.6k",
  },
];

export function RegistryIntegration() {
  return (
    <section
      id="registry"
      aria-labelledby="registry-heading"
      className="scroll-mt-32 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            id="registry-heading"
            className="text-xl font-semibold text-slate-900 md:text-2xl"
          >
            Container Registry
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Manage image lifecycles, vulnerability scans, and provenance for your workloads.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2" type="button">
            <Download size={16} aria-hidden />
            Pull credentials
          </Button>
          <Button size="sm" className="gap-2" type="button">
            <Upload size={16} aria-hidden />
            Push artifact
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle>Image repositories</CardTitle>
            <CardDescription>
              Integrated with Harbor registry. Results include vulnerability scan summaries.
            </CardDescription>
          </div>
          <Tooltip content="Trigger a full rescan on the latest tags across all repositories.">
            <Button variant="ghost" size="sm" className="gap-2 text-primary" type="button">
              <Box size={16} aria-hidden />
              Run security scan
            </Button>
          </Tooltip>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Repository
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Latest tag
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Size
                </th>
                <th scope="col" className="py-3 pr-6 font-semibold">
                  Vulnerabilities
                </th>
                <th scope="col" className="py-3 font-semibold">
                  Pulls
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {repositories.map((repo) => (
                <tr key={repo.name} className="hover:bg-slate-50">
                  <th scope="row" className="py-4 pr-6 text-left font-medium text-slate-900">
                    {repo.name}
                  </th>
                  <td className="py-4 pr-6 text-slate-600">{repo.latestTag}</td>
                  <td className="py-4 pr-6 text-slate-600">{repo.size}</td>
                  <td className="py-4 pr-6">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor:
                          repo.vulnerabilities === 0 ? "rgba(34,197,94,0.15)" : "rgba(248,113,113,0.15)",
                        color: repo.vulnerabilities === 0 ? "rgb(22,163,74)" : "rgb(220,38,38)",
                      }}
                    >
                      <PackageOpen size={14} aria-hidden />
                      {repo.vulnerabilities === 0
                        ? "Clean"
                        : `${repo.vulnerabilities} vulnerabilities`}
                    </span>
                  </td>
                  <td className="py-4 text-slate-600">{repo.pulls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </section>
  );
}
