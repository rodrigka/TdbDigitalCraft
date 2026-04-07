"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { services } from "@/lib/mock-data";
import { EnvironmentBadge, StatusBadge } from "@/components/EnvironmentBadge";
import type { Environment } from "@/lib/mock-data";

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [envFilter, setEnvFilter] = useState<Environment | "all">("all");

  const filtered = services.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.clientName.toLowerCase().includes(search.toLowerCase()) ||
      s.technology.toLowerCase().includes(search.toLowerCase());
    const matchEnv = envFilter === "all" || s.environment === envFilter;
    return matchSearch && matchEnv;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Services</h1>
        <p className="text-sm text-slate-400">{services.length} services au total</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Filter size={14} className="text-slate-400" />
          {(["all", "Production", "Développement", "Test"] as const).map((env) => (
            <button
              key={env}
              onClick={() => setEnvFilter(env)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                envFilter === env
                  ? "bg-violet-600/30 text-violet-300"
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {env === "all" ? "Tous" : env}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#161029]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Service</th>
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Environnement</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Technologie</th>
                <th className="px-5 py-3 text-right">Uptime</th>
                <th className="px-5 py-3 text-right">Req/jour</th>
                <th className="px-5 py-3 text-right">Erreurs</th>
                <th className="px-5 py-3 text-right">Dernier déploiement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((s) => (
                <tr key={s.id} className="text-slate-300 transition-colors hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-white">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.description}</p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{s.clientName}</td>
                  <td className="px-5 py-3.5">
                    <EnvironmentBadge env={s.environment} />
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={s.status} />
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-400">{s.technology}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs">
                    <span className={s.uptime >= 99.5 ? "text-emerald-400" : s.uptime >= 95 ? "text-amber-400" : "text-red-400"}>
                      {s.uptime}%
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs text-slate-300">
                    {s.requestsToday.toLocaleString("fr-FR")}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs">
                    <span className={s.errorsToday > 20 ? "text-red-400" : "text-slate-400"}>
                      {s.errorsToday}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-xs text-slate-500">
                    {new Date(s.lastDeployedAt).toLocaleDateString("fr-FR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-slate-500">Aucun service trouvé</p>
        )}
      </div>
    </div>
  );
}
