import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import clientsData from '../data/clients.json';
import SubHeader from '../components/SubHeader';
import ClientInfoPanel from '../components/ClientInfoPanel';
import PolicyCard from '../components/PolicyCard';
import ActionsDropdown from '../components/ActionsDropdown';
import { openSecurePopup } from '../utils/openSecurePopup';

export default function PolicyList() {
  const { clientId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All');

  const client =
    state?.client ||
    clientsData.clients.find(c => c.id === clientId);

  if (!client) {
    return (
      <div className="min-h-screen bg-[#0f172a] pt-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 text-lg mb-4">Client not found.</p>
          <button
            onClick={() => navigate('/customers')}
            className="px-5 py-2.5 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-500"
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  const statuses = ['All', 'Active', 'Expiring Soon', 'Expired'];
  const filtered = statusFilter === 'All'
    ? client.policies
    : client.policies.filter(p => p.status === statusFilter);

  function handleSidebarAction(key) {
    if ((key === 'receipts' || key === 'endorse' || key === 'renew') && client.policies.length > 0) {
      openSecurePopup({ client, policy: client.policies[0], actionType: key });
    }
  }

  const activeCount = client.policies.filter(p => p.status === 'Active').length;
  const expiringCount = client.policies.filter(p => p.status === 'Expiring Soon').length;
  const expiredCount = client.policies.filter(p => p.status === 'Expired').length;

  return (
    <div className="min-h-screen bg-[#0f172a] pt-16">
      <SubHeader client={client} policies={client.policies} />

      <div className="max-w-7xl mx-auto px-6 pt-8 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <button onClick={() => navigate('/customers')} className="hover:text-violet-400 transition-colors">
            Customers
          </button>
          <span>›</span>
          <span className="text-slate-300 font-medium">{client.name}</span>
        </div>

        <div className="flex gap-6">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <ClientInfoPanel client={client} />

            {/* Policy count + filter */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold text-lg">
                Policies
                <span className="ml-2 text-slate-500 font-normal text-sm">({client.policies.length})</span>
              </h2>
              <div className="flex items-center gap-2">
                {statuses.map(s => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      statusFilter === s
                        ? 'bg-violet-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-10 text-center">
                <p className="text-slate-500">No policies match the selected filter.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filtered.map(policy => (
                  <PolicyCard key={policy.policyId} policy={policy} client={client} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="w-60 flex-shrink-0">
            <div className="sticky top-28">
              {/* Account actions */}
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 mb-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Account Actions</p>
                <div className="flex justify-end">
                  <ActionsDropdown onAction={handleSidebarAction} label="Actions ▾" variant="primary" />
                </div>
              </div>

              {/* Policy summary */}
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Policy Summary</p>
                <div className="space-y-2">
                  <SidebarStat label="Active" value={activeCount} color="text-emerald-400" />
                  <SidebarStat label="Expiring Soon" value={expiringCount} color="text-amber-400" />
                  <SidebarStat label="Expired" value={expiredCount} color="text-red-400" />
                  <div className="border-t border-slate-700/50 pt-2 mt-2">
                    <SidebarStat label="Total" value={client.policies.length} color="text-cyan-400" bold />
                  </div>
                </div>
              </div>

              {/* Client ID */}
              <div className="mt-4 bg-slate-800/40 border border-slate-700/30 rounded-xl p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-600 mb-1">Client ID</p>
                <p className="text-slate-400 text-sm font-mono">{client.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarStat({ label, value, color, bold }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-400 text-xs">{label}</span>
      <span className={`text-sm ${bold ? 'font-bold' : 'font-semibold'} ${color}`}>{value}</span>
    </div>
  );
}
