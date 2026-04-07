"use client";

import { useState } from "react";
import { recentLogs } from "@/lib/mock-data";

const levelStyles = {
  info: "text-blue-400 bg-blue-500/10",
  warning: "text-amber-400 bg-amber-500/10",
  error: "text-red-400 bg-red-500/10",
  critical: "text-rose-300 bg-rose-500/20 font-semibold",
};

const levels = ["all", "info", "warning", "error", "critical"] as const;

export default function LogsPage() {
  const [levelFilter, setLevelFilter] = useState<string>("all");

  const filtered = recentLogs.filter(
    (l) => levelFilter === "all" || l.level === levelFilter
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Logs</h1>
        <p className="text-sm text-slate-400">Journal d&apos;activité en temps réel</p>
      </div>

      {/* Level filter */}
      <div className="flex items-center gap-1.5">
        {levels.map((lvl) => (
          <button
            key={lvl}
            onClick={() => setLevelFilter(lvl)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
              levelFilter === lvl
                ? "bg-violet-600/30 text-violet-300"
                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {lvl === "all" ? "Tous" : lvl}
          </button>
        ))}
      </div>

      {/* Log entries */}
      <div className="space-y-2">
        {filtered.map((log) => (
          <div
            key={log.id}
            className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#161029] px-5 py-4"
          >
            <span
              className={`mt-0.5 shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${levelStyles[log.level]}`}
            >
              {log.level}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-200">{log.message}</p>
              <p className="mt-1 text-xs text-slate-500">
                {log.serviceName} · {log.clientName}
              </p>
            </div>
            <span className="shrink-0 text-xs text-slate-500">
              {new Date(log.timestamp).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-slate-500">Aucun log pour ce filtre</p>
        )}
      </div>
    </div>
  );
}
