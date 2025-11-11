import { TopBar } from "@/components/layout/top-bar";
import { SideNav } from "@/components/navigation/side-nav";
import { DashboardOverview } from "@/components/sections/dashboard-overview";
import { ClusterManagement } from "@/components/sections/cluster-management";
import { PipelineBuilder } from "@/components/sections/pipeline-builder";
import { MonitoringAndLogging } from "@/components/sections/monitoring-logging";
import { RBACManagement } from "@/components/sections/rbac-management";
import { ConfigManagement } from "@/components/sections/config-management";
import { RegistryIntegration } from "@/components/sections/registry-integration";
import { DocumentationSupport } from "@/components/sections/documentation-support";

export default function Home() {
  return (
    <div className="min-h-screen bg-muted pb-16">
      <TopBar />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-col gap-6 lg:flex-row">
          <SideNav />
          <div className="flex-1 space-y-16 pb-10">
            <DashboardOverview />
            <ClusterManagement />
            <PipelineBuilder />
            <MonitoringAndLogging />
            <RBACManagement />
            <ConfigManagement />
            <RegistryIntegration />
            <DocumentationSupport />
          </div>
        </div>
      </main>
      <footer className="mx-auto mt-12 flex max-w-7xl flex-col items-start gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} KubeSense. Built to empower secure on-premise Kubernetes operations.
        </p>
        <nav className="flex flex-wrap items-center gap-4">
          <a
            href="#docs"
            className="rounded px-1 py-0.5 transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Accessibility
          </a>
          <a
            href="#docs"
            className="rounded px-1 py-0.5 transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Status
          </a>
          <a
            href="#docs"
            className="rounded px-1 py-0.5 transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Trust Center
          </a>
        </nav>
      </footer>
    </div>
  );
}
