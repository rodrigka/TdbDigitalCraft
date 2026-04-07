import type { Environment, ServiceStatus } from "@/lib/mock-data";

const envColors: Record<Environment, string> = {
  Production: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Développement: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Test: "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

const statusColors: Record<ServiceStatus, string> = {
  actif: "bg-emerald-500/15 text-emerald-400",
  "en développement": "bg-blue-500/15 text-blue-400",
  "en pause": "bg-slate-500/15 text-slate-400",
  archivé: "bg-red-500/15 text-red-400",
};

export function EnvironmentBadge({ env }: { env: Environment }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${envColors[env]}`}>
      {env}
    </span>
  );
}

export function StatusBadge({ status }: { status: ServiceStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[status]}`}>
      {status}
    </span>
  );
}

export function ClientStatusBadge({ status }: { status: "actif" | "inactif" | "prospect" }) {
  const colors = {
    actif: "bg-emerald-500/15 text-emerald-400",
    inactif: "bg-slate-500/15 text-slate-400",
    prospect: "bg-violet-500/15 text-violet-400",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[status]}`}>
      {status}
    </span>
  );
}
