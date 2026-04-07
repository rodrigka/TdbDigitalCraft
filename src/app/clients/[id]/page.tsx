"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mail, Building2 } from "lucide-react";
import { clients, services, generateServiceUsageData } from "@/lib/mock-data";
import { EnvironmentBadge, StatusBadge, ClientStatusBadge } from "@/components/EnvironmentBadge";
import UsageChart from "@/components/UsageChart";

export default function ClientDetailPage() {
  const params = useParams();
  const client = clients.find((c) => c.id === params.id);

  if (!client) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-slate-400">Client introuvable</p>
      </div>
    );
  }

  const clientServices = services.filter((s) => s.clientId === client.id);
  const totalRequests = clientServices.reduce((a, s) => a + s.requestsToday, 0);
  const totalErrors = clientServices.reduce((a, s) => a + s.errorsToday, 0);

  // Aggregate usage data across all client services
  const aggregatedUsage = clientServices.length > 0
    ? generateServiceUsageData(clientServices[0].id, 14).map((point, i) => {
        const combined = { ...point, requests: 0, errors: 0, latency: 0 };
        clientServices.forEach((s) => {
          const sData = generateServiceUsageData(s.id, 14);
          if (sData[i]) {
            combined.requests += sData[i].requests;
            combined.errors += sData[i].errors;
            combined.latency = Math.max(combined.latency, sData[i].latency);
          }
        });
        return combined;
      })
    : [];

  return (
    <div className="space-y-8">
      {/* Back + header */}
      <div>
        <Link
          href="/clients"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-violet-400"
        >
          <ArrowLeft size={14} /> Retour aux clients
        </Link>
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-600/20 text-3xl">
            {client.logo}
          </span>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{client.name}</h1>
              <ClientStatusBadge status={client.status} />
            </div>
            <div className="mt-1 flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <Building2 size={13} /> {client.industry}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail size={13} /> {client.email}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Services", value: clientServices.length },
          { label: "Req. aujourd'hui", value: totalRequests.toLocaleString("fr-FR") },
          { label: "Erreurs", value: totalErrors },
          { label: "Plan", value: client.plan },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-white/10 bg-[#161029] p-4 text-center">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="mt-1 text-xs text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Usage chart */}
      {aggregatedUsage.length > 0 && (
        <UsageChart
          data={aggregatedUsage}
          dataKey="requests"
          color="#7c3aed"
          title={`Utilisation — ${client.name} (14 jours)`}
        />
      )}

      {/* Services table */}
      <div className="rounded-xl border border-white/10 bg-[#161029] p-5">
        <h3 className="mb-4 text-sm font-semibold text-white">
          Services ({clientServices.length})
        </h3>
        {clientServices.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">Aucun service pour ce client</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">Service</th>
                  <th className="pb-3 pr-4">Environnement</th>
                  <th className="pb-3 pr-4">Statut</th>
                  <th className="pb-3 pr-4">Technologie</th>
                  <th className="pb-3 pr-4 text-right">Uptime</th>
                  <th className="pb-3 pr-4 text-right">Req/jour</th>
                  <th className="pb-3 text-right">Erreurs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {clientServices.map((s) => (
                  <tr key={s.id} className="text-slate-300">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-white">{s.name}</p>
                      <p className="text-xs text-slate-500">{s.description}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <EnvironmentBadge env={s.environment} />
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-400">{s.technology}</td>
                    <td className="py-3 pr-4 text-right font-mono text-xs">
                      <span className={s.uptime >= 99.5 ? "text-emerald-400" : s.uptime >= 95 ? "text-amber-400" : "text-red-400"}>
                        {s.uptime}%
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-xs text-slate-300">
                      {s.requestsToday.toLocaleString("fr-FR")}
                    </td>
                    <td className="py-3 text-right font-mono text-xs">
                      <span className={s.errorsToday > 20 ? "text-red-400" : "text-slate-400"}>
                        {s.errorsToday}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
