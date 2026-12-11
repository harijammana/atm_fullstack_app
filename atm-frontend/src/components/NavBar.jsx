import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { account, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer flex items-center gap-2"
        >
          <span className="bg-blue-600 text-white font-bold px-2.5 py-1 rounded-lg text-sm">
            ATM
          </span>
          <span className="text-white font-semibold text-lg tracking-wide">
            Bank Portal
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-slate-300 text-sm hidden sm:block">
            Hi, <strong className="text-white">{account?.clientName}</strong>
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/30 px-4 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}