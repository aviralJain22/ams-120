import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import clientsData from '../data/clients.json';

export default function CustomerSearch() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filtered = query.trim().length === 0
    ? clientsData.clients
    : clientsData.clients.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase())
      );

  function handleSelect(client) {
    navigate(`/customers/${client.id}/policies`, { state: { client } });
  }

  return (
    <div className="min-h-screen bg-[#0f172a] pt-16">
      <div className="max-w-3xl mx-auto px-6 pt-14 pb-20">

        {/* Page title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black text-white mb-2">Customer Search</h1>
          <p className="text-slate-500 text-sm">Search by client name to view policies and account details</p>
        </div>

        {/* Search bar */}
        <div className="relative mb-8">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search clients by name…"
            className="w-full px-5 py-4 pr-14 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-base focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
            autoFocus
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 flex items-center justify-center text-white hover:from-violet-500 hover:to-cyan-500 transition-all">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
        </div>

        {/* Results */}
        <div>
          {filtered.length === 0 && query.trim().length > 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-500 text-base">No clients found for "<span className="text-slate-300">{query}</span>"</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-slate-600 uppercase tracking-widest font-semibold mb-3">
                {query.trim() ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''}` : `All clients (${filtered.length})`}
              </p>
              <div className="flex flex-col gap-3">
                {filtered.map(client => (
                  <ClientCard key={client.id} client={client} onSelect={() => handleSelect(client)} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ClientCard({ client, onSelect }) {
  const activeCount = client.policies.filter(p => p.status === 'Active').length;
  const expiringCount = client.policies.filter(p => p.status === 'Expiring Soon').length;

  return (
    <button
      onClick={onSelect}
      className="w-full text-left p-4 rounded-xl bg-slate-800/70 border border-slate-700/60 hover:border-violet-500/50 hover:bg-slate-800 transition-all group"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/30 to-cyan-600/30 border border-slate-600 flex items-center justify-center text-lg font-black text-violet-300 flex-shrink-0">
            {client.name.charAt(0)}
          </div>
          <div>
            <p className="text-white font-bold text-base group-hover:text-violet-200 transition-colors">{client.name}</p>
            <p className="text-slate-500 text-xs mt-0.5">
              {client.address.city}, {client.address.state}
              <span className="mx-2 text-slate-700">·</span>
              {client.phone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {activeCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-300 border border-emerald-700/40 text-xs font-semibold">
              {activeCount} Active
            </span>
          )}
          {expiringCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-amber-900/50 text-amber-300 border border-amber-700/40 text-xs font-semibold">
              {expiringCount} Expiring
            </span>
          )}
          <span className="text-slate-600 text-lg group-hover:text-slate-400 transition-colors">›</span>
        </div>
      </div>
    </button>
  );
}
