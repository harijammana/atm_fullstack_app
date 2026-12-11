import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import { getTransactions } from "../api/atmApi";

export default function Transactions() {
  const { account } = useAuth();
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await getTransactions(account.accountNo);
        setTransactions(res.data);
      } catch (err) {
        setError(err.response?.data?.error || "Transaction history load avvaledhu.");
      } finally {
        setLoading(false);
      }
    };
    if (account?.accountNo) {
      fetchHistory();
    }
  }, [account?.accountNo]);

  const filteredList = transactions.filter((tx) => {
    if (filter === "ALL") return true;
    if (filter === "TRANSFER") {
      return tx.transactionType?.toUpperCase().includes("TRANSFER");
    }
    return tx.transactionType?.toUpperCase() === filter;
  });

  const isCredit = (type) => {
    const t = type?.toUpperCase() || "";
    return t === "DEPOSIT" || t === "TRANSFER_IN";
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="max-w-4xl mx-auto p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-slate-400 hover:text-white text-sm inline-flex items-center gap-1 cursor-pointer"
          >
            ← Back to Dashboard
          </button>

          <div className="flex gap-2 flex-wrap">
            {["ALL", "DEPOSIT", "WITHDRAW", "TRANSFER"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filter === tab
                    ? "bg-blue-600 text-white"
                    : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="mb-5">
            <h1 className="text-2xl font-bold text-purple-400">Mini Statement</h1>
            <p className="text-slate-400 text-sm mt-1">
              Account No: <span className="text-white font-mono">{account?.accountNo}</span>
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-slate-400 py-8 text-center">Loading transactions...</p>
          ) : filteredList.length === 0 ? (
            <p className="text-slate-400 py-8 text-center">No transactions found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                    <th className="py-3 px-4">TXN ID</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">Date &amp; Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {filteredList.map((tx) => {
                    const credit = isCredit(tx.transactionType);
                    return (
                      <tr key={tx.transactionId} className="hover:bg-slate-800/40 transition">
                        <td className="py-3.5 px-4 font-mono text-slate-300">
                          #{tx.transactionId}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              credit
                                ? "bg-emerald-500/15 text-emerald-400"
                                : "bg-red-500/15 text-red-400"
                            }`}
                          >
                            {tx.transactionType}
                          </span>
                        </td>
                        <td
                          className={`py-3.5 px-4 font-semibold ${
                            credit ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {credit ? "+" : "−"} ₹{" "}
                          {Number(tx.amount || 0).toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                          })}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400">
                          {formatDate(tx.transactionDate)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
