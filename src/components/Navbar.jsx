import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Award, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  // Hide Navbar only on auth screens to avoid distraction
  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="bg-slate-900/50 backdrop-blur-xl border-b border-slate-800/60 px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50 transition-all">
      <div className="flex items-center gap-4">
        <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="bg-gradient-to-tr from-blue-500 to-purple-500 p-1.5 rounded-lg shadow-lg shadow-blue-500/20">
            <Award className="text-white w-5 h-5" />
          </div>
          <h1 className="font-black text-xl tracking-tight text-white drop-shadow-md">CGPA Tracker</h1>
        </Link>
      </div>
      
      <div className="flex items-center gap-5">
        {user ? (
          <>
            <span className="font-semibold text-slate-300 hidden sm:inline-block">Hi, {user.name}</span>
            <button onClick={logout} className="text-sm font-bold text-slate-400 hover:text-red-400 transition-colors flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700/50 hover:border-red-500/30 hover:bg-red-500/10 shadow-sm">
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Log Out</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-bold text-slate-300 hover:text-blue-400 transition-colors hidden sm:inline-block">
              Login
            </Link>
            <Link to="/register" className="text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-5 py-2.5 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_20px_rgba(79,70,229,0.5)] transition-all">
              Sign Up Free
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
