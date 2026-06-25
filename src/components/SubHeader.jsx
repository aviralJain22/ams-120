import { openSecurePopup } from '../utils/openSecurePopup';

const ACTIONS = ['Renew', 'Endorse', 'Copy', 'Cancel', 'Print'];

export default function SubHeader({ client, policies }) {
  function handleAction(action) {
    const a = action.toLowerCase();
    if ((a === 'renew' || a === 'endorse') && policies.length > 0) {
      openSecurePopup({ client, policy: policies[0], actionType: a });
    }
  }

  return (
    <div className="sticky top-16 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-700/50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-12 flex items-center gap-2">
        {ACTIONS.map(action => (
          <button
            key={action}
            onClick={() => handleAction(action)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              action === 'Renew' || action === 'Endorse'
                ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:from-violet-500 hover:to-cyan-500 shadow-sm'
                : action === 'Cancel'
                ? 'bg-slate-700 text-red-400 hover:bg-red-900/40 hover:text-red-300 border border-slate-600'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600'
            }`}
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
}
