"use client";

import * as React from "react";
import { Activity, AlertTriangle, Database, Flame, LineChart, Pause, Play } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tooltip } from "../ui/tooltip";
import clsx from "clsx";

const metricSeries = [
  { label: "API latency", value: "142 ms", trend: "+12%", color: "bg-primary/70" },
  { label: "Pod restarts", value: "8", trend: "-21%", color: "bg-emerald-500/80" },
  { label: "Error rate", value: "0.6%", trend: "-8%", color: "bg-amber-500/80" },
  { label: "Queue depth", value: "57", trend: "+4%", color: "bg-rose-500/80" },
];

const alertFeed = [
  {
    type: "SLO breach",
    severity: "high",
    description: "Payment API latency > 200ms for 5 minutes.",
    source: "Prometheus",
  },
  {
    type: "Disk pressure",
    severity: "medium",
    description: "Edge POP 01 nodes observing >75% disk usage.",
    source: "Prometheus",
  },
  {
    type: "Anomaly detection",
    severity: "low",
    description: "Unusual login burst detected in grafana namespace.",
    source: "Elasticsearch",
  },
];

const logs = [
  {
    timestamp: "12:18:04",
    level: "INFO",
    service: "payment-service",
    message: "Completed batch settlement (7.3s).",
  },
  {
    timestamp: "12:17:51",
    level: "WARN",
    service: "inventory-api",
    message: "Retrying request to ERP connector (attempt 2).",
  },
  {
    timestamp: "12:17:32",
    level: "ERROR",
    service: "ml-serving",
    message: "TensorRT model warmup exceeded SLA, falling back to CPU.",
  },
  {
    timestamp: "12:17:12",
    level: "INFO",
    service: "portal-web",
    message: "Ingress controller reloaded configuration.",
  },
];

export function MonitoringAndLogging() {
  const [isStreaming, setStreaming] = React.useState(true);

  return (
    <section
      id="monitoring"
      aria-labelledby="monitoring-heading"
      className="scroll-mt-32 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            id="monitoring-heading"
            className="text-xl font-semibold text-slate-900 md:text-2xl"
          >
            Monitoring &amp; Logging
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Observe signals from Prometheus metrics, Elasticsearch logs, and alert pipelines in real time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Tooltip content={isStreaming ? "Pause live updates" : "Resume live updates"}>
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={() => setStreaming((prev) => !prev)}
              className="gap-2"
            >
              {isStreaming ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
              {isStreaming ? "Streaming" : "Paused"}
            </Button>
          </Tooltip>
          <Button variant="primary" size="sm" type="button" className="gap-2">
            <LineChart size={16} aria-hidden />
            Open Grafana
          </Button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle>Real-time Metrics</CardTitle>
            <CardDescription>
              Streaming Prometheus metrics smoothed with 60-second windows.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              {metricSeries.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    {metric.label}
                  </p>
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-2xl font-semibold text-slate-900">{metric.value}</span>
                    <span className="text-xs font-medium text-emerald-600">{metric.trend}</span>
                  </div>
                  <div className="mt-4 h-24 overflow-hidden rounded-xl bg-white">
                    <div className="flex h-full items-end gap-1 px-2">
                      {Array.from({ length: 18 }).map((_, index) => (
                        <span
                          key={index}
                          className={clsx(
                            "flex-1 rounded-t-full",
                            metric.color,
                            "transition-all duration-700",
                          )}
                          style={{
                            height: `${40 + Math.sin(index + metric.label.length) * 30 + index * 2}%`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-dashed border-primary/40 p-4 text-sm text-primary">
              <strong className="font-semibold">PromQL feed:</strong>{" "}
              <code className="rounded bg-primary/10 px-2 py-1">
                histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by
                (le, service))
              </code>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4 xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
              <CardDescription>Alertmanager routes with deduplication applied.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {alertFeed.map((alert) => (
                <article
                  key={alert.description}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                  aria-label={`${alert.type} from ${alert.source}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <AlertTriangle size={16} aria-hidden />
                      {alert.type}
                    </div>
                    <span
                      className={clsx(
                        "rounded-full px-3 py-1 text-xs font-semibold uppercase",
                        alert.severity === "high" && "bg-red-100 text-red-700",
                        alert.severity === "medium" && "bg-amber-100 text-amber-700",
                        alert.severity === "low" && "bg-blue-100 text-blue-700",
                      )}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{alert.description}</p>
                  <p className="mt-3 text-xs font-medium text-slate-500">
                    Routed via {alert.source} · Escalate to on-call SRE
                  </p>
                </article>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Log Aggregation</CardTitle>
              <CardDescription>Elasticsearch cluster pipeline with hot/warm tiers.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                  <Database size={14} aria-hidden />
                  42 indices
                </span>
                <span className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                  <Activity size={14} aria-hidden />
                  2.3m events/min
                </span>
                <span className="flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 font-semibold text-rose-600">
                  <Flame size={14} aria-hidden />
                  92 retention rules
                </span>
              </div>
              <div
                className="rounded-2xl border border-slate-200 bg-slate-50"
                role="log"
                aria-live={isStreaming ? "polite" : "off"}
              >
                <table className="w-full text-left">
                  <thead className="text-xs uppercase text-slate-500">
                    <tr>
                      <th scope="col" className="px-4 py-2 font-semibold">
                        Time
                      </th>
                      <th scope="col" className="px-4 py-2 font-semibold">
                        Level
                      </th>
                      <th scope="col" className="px-4 py-2 font-semibold">
                        Service
                      </th>
                      <th scope="col" className="px-4 py-2 font-semibold">
                        Message
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {logs.map((log) => (
                      <tr key={`${log.timestamp}-${log.service}`} className="text-xs text-slate-600">
                        <td className="px-4 py-2 font-semibold text-slate-500">{log.timestamp}</td>
                        <td className="px-4 py-2">
                          <span
                            className={clsx(
                              "rounded-full px-2 py-1 font-semibold",
                              log.level === "ERROR" && "bg-rose-100 text-rose-600",
                              log.level === "WARN" && "bg-amber-100 text-amber-700",
                              log.level === "INFO" && "bg-emerald-100 text-emerald-700",
                            )}
                          >
                            {log.level}
                          </span>
                        </td>
                        <td className="px-4 py-2 font-medium text-slate-700">{log.service}</td>
                        <td className="px-4 py-2">{log.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
