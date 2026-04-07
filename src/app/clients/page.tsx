"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useState } from "react";
import { clients, services } from "@/lib/mock-data";
import { ClientStatusBadge } from "@/components/EnvironmentBadge";

export default function ClientsPage() {
  const [search, setSearch] = useState("");

  const filtered = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Clients</h1>
          <p className="text-sm text-slate-400">{clients.length} clients enregistrés</p>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((client) => {
          const clientServices = services.filter((s) => s.clientId === client.id);
          const totalReqs = clientServices.reduce((a, s) => a + s.requestsToday, 0);
          return (
            <Link
              key={client.id}
              href={`/clients/${client.id}`}
              className="group rounded-xl border border-white/10 bg-[#161029] p-5 transition-colors hover:border-violet-500/30 hover:bg-[#1a1233]"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-600/20 text-xl">
                    {client.logo}
                  </span>
                  <div>
                    <p className="font-semibold text-white group-hover:text-violet-300">
                      {client.name}
                    </p>
                    <p className="text-xs text-slate-500">{client.industry}</p>
                  </div>
                </div>
                <ClientStatusBadge status={client.status} />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-white/5 px-2 py-2">
                  <p className="text-lg font-bold text-white">{clientServices.length}</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">Services</p>
                </div>
                <div className="rounded-lg bg-white/5 px-2 py-2">
                  <p className="text-lg font-bold text-white">
                    {totalReqs > 1000 ? `${(totalReqs / 1000).toFixed(1)}k` : totalReqs}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">Req/jour</p>
                </div>
                <div className="rounded-lg bg-white/5 px-2 py-2">
                  <p className="text-lg font-bold text-white">{client.plan}</p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">Plan</p>
                </div>
              </div>

              <div className="mt-4 border-t border-white/5 pt-3">
                <p className="text-xs text-slate-500">
                  <span className="text-slate-400">{client.contact}</span> · {client.email}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
