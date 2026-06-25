import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a] border-b border-slate-700/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg">
            <span className="text-white text-xs font-black">A</span>
          </div>
          <span className="text-white font-bold text-lg tracking-wide">
            AMS<span className="text-cyan-400">360</span>
          </span>
        </button>

        <nav className="flex items-center gap-3">
          <button
            onClick={() => navigate('/customers')}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-semibold hover:from-violet-500 hover:to-cyan-500 transition-all shadow-md hover:shadow-violet-500/25"
          >
            Customers
          </button>
        </nav>
      </div>
    </header>
  );
}
