"use client";

import * as React from "react";
import { Check, ShieldCheck, UserPlus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Dialog } from "../ui/dialog";

type Permission = "deploy" | "scale" | "observe" | "manageRbac" | "manageConfig";

type Role = {
  name: string;
  description: string;
  permissions: Permission[];
};

const roles: Role[] = [
  {
    name: "Platform Admin",
    description: "Full control plane access including security, networking, and GitOps policies.",
    permissions: ["deploy", "scale", "observe", "manageRbac", "manageConfig"],
  },
  {
    name: "DevOps Engineer",
    description: "Manage workloads, deploy applications, and handle cluster scaling operations.",
    permissions: ["deploy", "scale", "observe", "manageConfig"],
  },
  {
    name: "SRE",
    description: "Operational visibility with capability to scale and remediate critical workloads.",
    permissions: ["scale", "observe"],
  },
  {
    name: "Auditor",
    description: "Read-only access to configuration drifts, audit trails, and metrics.",
    permissions: ["observe"],
  },
];

const permissionLabels: Record<Permission, string> = {
  deploy: "Deploy workloads",
  scale: "Scale clusters",
  observe: "View metrics & logs",
  manageRbac: "Manage RBAC",
  manageConfig: "Manage GitOps config",
};

export function RBACManagement() {
  const [selectedRole, setSelectedRole] = React.useState(roles[1]);

  return (
    <section id="rbac" aria-labelledby="rbac-heading" className="scroll-mt-32 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="rbac-heading" className="text-xl font-semibold text-slate-900 md:text-2xl">
            Role-Based Access Control
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Govern fine-grained access policies mapped to organizational roles and SSO groups.
          </p>
        </div>
        <Dialog
          title="Assign RBAC role"
          description="Invite a collaborator and align them to a predefined or custom role."
          trigger={
            <Button className="inline-flex items-center gap-2">
              <UserPlus size={16} aria-hidden />
              Invite User
            </Button>
          }
        >
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              const closeButton = (event.currentTarget.parentElement?.parentElement?.querySelector(
                "[data-radix-dialog-close]",
              ) ?? null) as HTMLButtonElement | null;
              closeButton?.click();
            }}
          >
            <label className="block text-sm font-medium text-slate-700">
              Email address
              <input
                required
                type="email"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="devops@example.com"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Role
              <select
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {roles.map((role) => (
                  <option key={role.name}>{role.name}</option>
                ))}
              </select>
            </label>
            <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
              Invitations expire after 48 hours. Users authenticate via your SSO provider and inherit all applicable policies.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
              <Button type="submit">
                <ShieldCheck size={16} aria-hidden />
                Send Invite
              </Button>
            </div>
          </form>
        </Dialog>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Role catalog</CardTitle>
            <CardDescription>Select a role to inspect its permission scope.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {roles.map((role) => (
              <button
                key={role.name}
                type="button"
                onClick={() => setSelectedRole(role)}
                className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-pressed={selectedRole.name === role.name}
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">{role.name}</p>
                  {selectedRole.name === role.name ? (
                    <span className="text-primary" aria-hidden>
                      <Check size={16} />
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-xs text-slate-500">{role.description}</p>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{selectedRole.name} permissions</CardTitle>
            <CardDescription>
              Applied to {selectedRole.permissions.length} functional areas across the platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Capability
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Granted
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(Object.keys(permissionLabels) as Permission[]).map((permission) => (
                  <tr key={permission}>
                    <th scope="row" className="py-4 pr-4 text-slate-700">
                      {permissionLabels[permission]}
                    </th>
                    <td className="py-4 text-slate-700">
                      {selectedRole.permissions.includes(permission) ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          <ShieldCheck size={14} aria-hidden />
                          Allowed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                          Restricted
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
