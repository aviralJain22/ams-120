import { useNavigate } from 'react-router-dom';
import clientsData from '../data/clients.json';

export default function Home() {
  const navigate = useNavigate();
  const totalPolicies = clientsData.clients.reduce((sum, c) => sum + c.policies.length, 0);
  const activePolicies = clientsData.clients
    .flatMap(c => c.policies)
    .filter(p => p.status === 'Active').length;
  const expiringSoon = clientsData.clients
    .flatMap(c => c.policies)
    .filter(p => p.status === 'Expiring Soon').length;

  return (
    <div className="min-h-screen bg-[#0f172a] pt-16">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-[#0f172a] to-cyan-900/20 pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-48 h-48 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold mb-6 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            INSURANCE AGENCY MANAGEMENT SYSTEM
          </div>
          <h1 className="text-5xl font-black text-white mb-4 leading-tight">
            AMS<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">360</span>
          </h1>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Streamline your insurance operations — search clients, manage policies, and process actions from one unified portal.
          </p>
          <button
            onClick={() => navigate('/customers')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-bold text-base hover:from-violet-500 hover:to-cyan-500 transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5"
          >
            <span>Search Customers</span>
            <span>→</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-3 gap-5">
          <StatCard
            icon="👥"
            label="Total Clients"
            value={clientsData.clients.length}
            accent="violet"
          />
          <StatCard
            icon="✅"
            label="Active Policies"
            value={activePolicies}
            accent="emerald"
          />
          <StatCard
            icon="⏳"
            label="Expiring Soon"
            value={expiringSoon}
            accent="amber"
            onClick={() => navigate('/customers')}
          />
        </div>

        {/* Quick access */}
        <div className="mt-10 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-slate-300 font-bold text-sm uppercase tracking-widest mb-4">Quick Access — Recent Clients</h2>
          <div className="grid grid-cols-2 gap-3">
            {clientsData.clients.slice(0, 4).map(client => (
              <button
                key={client.id}
                onClick={() => navigate(`/customers/${client.id}/policies`, { state: { client } })}
                className="text-left p-4 rounded-xl bg-slate-800/80 border border-slate-700/50 hover:border-violet-500/40 hover:bg-slate-700/60 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600/30 to-cyan-600/30 border border-slate-600 flex items-center justify-center text-sm font-bold text-violet-300">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-slate-100 font-semibold text-sm group-hover:text-white transition-colors">{client.name}</p>
                    <p className="text-slate-500 text-xs">{client.address.city} · {client.policies.length} {client.policies.length === 1 ? 'policy' : 'policies'}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, accent, onClick }) {
  const colors = {
    violet: 'from-violet-500/10 to-violet-500/5 border-violet-500/20 text-violet-400',
    emerald: 'from-emerald-500/10 to-emerald-500/5 border-emerald-500/20 text-emerald-400',
    amber: 'from-amber-500/10 to-amber-500/5 border-amber-500/20 text-amber-400',
  };
  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br ${colors[accent]} border rounded-xl p-5 ${onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform' : ''}`}
    >
      <div className="text-2xl mb-3">{icon}</div>
      <p className="text-3xl font-black text-white mb-1">{value}</p>
      <p className="text-slate-400 text-sm">{label}</p>
    </div>
  );
}
