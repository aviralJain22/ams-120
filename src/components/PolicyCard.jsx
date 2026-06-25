import ActionsDropdown from './ActionsDropdown';
import { openSecurePopup } from '../utils/openSecurePopup';

const STATUS_STYLES = {
  'Active': 'bg-emerald-900/50 text-emerald-300 border border-emerald-700/50',
  'Expiring Soon': 'bg-amber-900/50 text-amber-300 border border-amber-700/50',
  'Expired': 'bg-red-900/50 text-red-400 border border-red-700/50',
};

const TYPE_ICONS = {
  Auto: '🚗', Home: '🏠', Commercial: '🏢', Health: '🏥',
  Life: '💼', Travel: '✈️',
};

export default function PolicyCard({ policy, client }) {
  function handleAction(key) {
    if (key === 'receipts') openSecurePopup({ client, policy, actionType: 'receipts' });
    else if (key === 'endorse') openSecurePopup({ client, policy, actionType: 'endorse' });
    else if (key === 'renew') openSecurePopup({ client, policy, actionType: 'renew' });
  }

  const premiumFormatted = `₹${policy.premium.toLocaleString('en-IN')}`;

  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5 hover:border-violet-500/40 hover:bg-slate-800/80 transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-xl shadow-inner">
            {TYPE_ICONS[policy.type] || '📄'}
          </div>
          <div>
            <p className="text-white font-bold text-base leading-tight">{policy.policyNumber}</p>
            <p className="text-slate-400 text-xs mt-0.5">{policy.type} — {policy.carrier}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${STATUS_STYLES[policy.status] || ''}`}>
            {policy.status}
          </span>
          <ActionsDropdown onAction={handleAction} label="Actions ▾" variant="secondary" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-700/50">
        <Stat label="Effective" value={policy.effectiveDate} />
        <Stat label="Expiry" value={policy.expiryDate} />
        <Stat label="Premium" value={premiumFormatted} highlight />
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }) {
  return (
    <div>
      <p className="text-xs text-slate-500 font-medium mb-0.5">{label}</p>
      <p className={`text-sm font-bold ${highlight ? 'text-cyan-400' : 'text-slate-200'}`}>{value}</p>
    </div>
  );
}
