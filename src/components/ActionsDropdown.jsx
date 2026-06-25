import { useState, useRef, useEffect } from 'react';

const MENU_ITEMS = [
  { key: 'receipts', label: 'Receipts', icon: '🧾' },
  { key: 'endorse', label: 'Endorse', icon: '✏️' },
  { key: 'renew', label: 'Renew', icon: '🔄' },
  { key: 'download', label: 'Download', icon: '⬇️' },
  { key: 'notes', label: 'Notes', icon: '📝' },
];

export default function ActionsDropdown({ onAction, label = 'Actions ▾', variant = 'primary' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const baseBtn =
    variant === 'primary'
      ? 'px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:from-violet-500 hover:to-cyan-500 transition-all shadow'
      : 'px-3 py-1.5 rounded-lg bg-slate-700 text-slate-200 text-xs font-medium hover:bg-slate-600 transition-all border border-slate-600';

  return (
    <div className="relative" ref={ref}>
      <button className={baseBtn} onClick={() => setOpen(v => !v)}>
        {label}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl shadow-black/40 overflow-hidden z-50">
          {MENU_ITEMS.map(item => (
            <button
              key={item.key}
              onClick={() => { onAction(item.key); setOpen(false); }}
              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-700 hover:text-white flex items-center gap-2.5 transition-colors"
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
