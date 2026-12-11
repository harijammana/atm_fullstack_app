import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import { getAccount } from "../api/atmApi";

export default function Dashboard() {
  const { account, updateAccount } = useAuth();
  const navigate = useNavigate();

  // Dashboard open ayinappudu MySQL nunchi latest balance refresh chesthundhi
  useEffect(() => {
    const fetchLatestAccount = async () => {
      try {
        const res = await getAccount(account.accountNo);
        updateAccount(res.data);
      } catch (err) {
        console.error("Failed to refresh balance", err);
      }
    };
    if (account?.accountNo) {
      fetchLatestAccount();
    }
  }, []);

  const menuItems = [
    {
      title: "Cash Deposit",
      desc: "Add money to your account",
      path: "/deposit",
      accent: "hover:border-emerald-500/60",
      badge: "text-emerald-400 bg-emerald-500/10",
      symbol: "+",
    },
    {
      title: "Cash Withdraw",
      desc: "Withdraw cash securely",
      path: "/withdraw",
      accent: "hover:border-red-500/60",
      badge: "text-red-400 bg-red-500/10",
      symbol: "−",
    },
    {
      title: "Fund Transfer",
      desc: "Send money to another account",
      path: "/transfer",
      accent: "hover:border-blue-500/60",
      badge: "text-blue-400 bg-blue-500/10",
      symbol: "⇄",
    },
    {
      title: "Mini Statement",
      desc: "View recent transaction history",
      path: "/transactions",
      accent: "hover:border-purple-500/60",
      badge: "text-purple-400 bg-purple-500/10",
      symbol: "☰",
    },
    {
      title: "Change PIN",
      desc: "Update your 4-digit ATM PIN",
      path: "/change-pin",
      accent: "hover:border-amber-500/60",
      badge: "text-amber-400 bg-amber-500/10",
      symbol: "✱",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Virtual ATM Card */}
        <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 rounded-2xl p-6 sm:p-8 border border-blue-500/30 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-blue-200 text-xs uppercase tracking-widest">
                {account?.accountType} Account
              </p>
              <h2 className="text-xl font-bold mt-1">{account?.clientName}</h2>
            </div>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold px-3 py-1 rounded-full uppercase">
              {account?.status || "ACTIVE"}
            </span>
          </div>

          <p className="text-blue-100/80 font-mono text-lg tracking-widest mb-6">
            A/C NO: {account?.accountNo}
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="text-blue-200 text-xs uppercase tracking-wider">
                Available Balance
              </p>
              <p className="text-3xl sm:text-4xl font-bold mt-1">
                ₹ {Number(account?.balance || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-blue-200 text-xs uppercase tracking-wider">
                Min. Balance Required
              </p>
              <p className="text-lg font-semibold text-blue-100 mt-1">
                ₹ {Number(account?.minBalance || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        {/* ATM Quick Actions */}
        <div>
          <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">
            Select a Service
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`bg-slate-900 border border-slate-800 ${item.accent} rounded-xl p-5 text-left transition cursor-pointer group`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl font-bold mb-4 ${item.badge}`}
                >
                  {item.symbol}
                </div>
                <h4 className="text-white font-semibold text-lg group-hover:text-blue-400 transition">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}