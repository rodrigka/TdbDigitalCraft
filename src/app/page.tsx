"use client";

import { Users, Box, Activity, AlertTriangle, Server, Zap } from "lucide-react";
import StatsCard from "@/components/StatsCard";
import UsageChart from "@/components/UsageChart";
import { EnvironmentBadge } from "@/components/EnvironmentBadge";
import { stats, services, recentLogs, generateUsageData } from "@/lib/mock-data";

const usageData = generateUsageData(30);

const logLevelStyles = {
  info: "text-blue-400 bg-blue-500/10",
  warning: "text-amber-400 bg-amber-500/10",
  error: "text-red-400 bg-red-500/10",
  critical: "text-rose-300 bg-rose-500/20 font-semibold",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Tableau de bord</h1>
        <p className="text-sm text-slate-400">
          Vue d&apos;ensemble de vos solutions IA — 7 avril 2026
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Clients actifs"
          value={stats.totalClients}
          icon={<Users size={20} />}
          trend="+2 ce trimestre"
          trendUp
        />
        <StatsCard
          label="Services déployés"
          value={stats.totalServices}
          icon={<Box size={20} />}
          trend={`${stats.servicesInProd} en prod`}
          trendUp
        />
        <StatsCard
          label="Requêtes aujourd'hui"
          value={stats.totalRequestsToday.toLocaleString("fr-FR")}
          icon={<Activity size={20} />}
          trend="+12% vs hier"
          trendUp
        />
        <StatsCard
          label="Erreurs aujourd'hui"
          value={stats.totalErrorsToday}
          icon={<AlertTriangle size={20} />}
          trend={`${((stats.totalErrorsToday / stats.totalRequestsToday) * 100).toFixed(2)}% taux d'erreur`}
          trendUp={false}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <UsageChart data={usageData} dataKey="requests" color="#7c3aed" title="Requêtes (30 jours)" />
        <UsageChart data={usageData} dataKey="errors" color="#ef4444" title="Erreurs (30 jours)" height={280} />
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Services overview */}
        <div className="rounded-xl border border-white/10 bg-[#161029] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Services par environnement</h3>
            <Server size={16} className="text-slate-400" />
          </div>
          <div className="space-y-3">
            {(["Production", "Développement", "Test"] as const).map((env) => {
              const envServices = services.filter((s) => s.environment === env);
              const pct = (envServices.length / services.length) * 100;
              return (
                <div key={env}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <EnvironmentBadge env={env} />
                    <span className="text-slate-400">{envServices.length} services</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Top services by requests */}
          <div className="mt-6">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Zap size={12} /> Top services (requêtes/jour)
            </h4>
            <div className="space-y-2">
              {[...services]
                .sort((a, b) => b.requestsToday - a.requestsToday)
                .slice(0, 5)
                .map((s) => (
                  <div key={s.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-white">{s.name}</span>
                      <span className="text-xs text-slate-500">{s.clientName}</span>
                    </div>
                    <span className="font-mono text-xs text-slate-300">
                      {s.requestsToday.toLocaleString("fr-FR")}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Recent logs */}
        <div className="rounded-xl border border-white/10 bg-[#161029] p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Logs récents</h3>
          <div className="space-y-2">
            {recentLogs.slice(0, 8).map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5"
              >
                <span
                  className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${logLevelStyles[log.level]}`}
                >
                  {log.level}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-slate-200">{log.message}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {log.serviceName} · {log.clientName} ·{" "}
                    {new Date(log.timestamp).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
