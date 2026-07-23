import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b border-ink-950/10 bg-bone-50/95 backdrop-blur sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-ink-950">
            Ledger
          </span>
          <span className="text-xs font-mono text-copper-600 uppercase tracking-widest">
            No. 01
          </span>
        </Link>
        {user && (
          <div className="flex items-center gap-5 text-sm">
            <span className="font-mono text-ink-700">{user.name}</span>
            <button
              onClick={handleLogout}
              className="border border-ink-950 px-3 py-1.5 text-ink-950 hover:bg-ink-950 hover:text-bone-50 transition-colors"
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
