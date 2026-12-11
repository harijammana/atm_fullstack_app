import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import { withdrawAmount } from "../api/atmApi";

export default function Withdraw() {
  const { account, updateAccount } = useAuth();
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  const quickAmounts = [500, 1000, 2000, 5000];

  const handleWithdraw = async (e) => {
    e.preventDefault();
    setError("");

    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      setError("Please enter a valid withdrawal amount.");
      return;
    }

    try {
      setLoading(true);
      const res = await withdrawAmount({
        accountNo: account.accountNo,
        amount: numAmount,
      });

      setTimeout(() => {
        updateAccount(res.data);
        setReceipt({
          amount: numAmount,
          newBalance: res.data.balance,
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
        setAmount("");
        setLoading(false);
      }, 700);
    } catch (err) {
      setError(err.response?.data?.error || "Withdraw failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="max-w-xl mx-auto p-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-slate-400 hover:text-white text-sm mb-6 inline-flex items-center gap-1 cursor-pointer"
        >
          ← Back to Dashboard
        </button>

        {loading ? (
          <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-10 text-center shadow-xl animate-pop">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full border-4 border-red-500/30 border-t-red-400 animate-spin" />
            <h2 className="text-xl font-bold text-red-400">Dispensing Your Cash...</h2>
            <p className="text-slate-400 text-sm mt-2">Please collect your cash from the tray</p>
          </div>
        ) : receipt ? (
          <div className="bg-slate-900 border border-red-500/40 rounded-2xl p-8 text-center shadow-2xl animate-pop">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-500/20 border-2 border-red-400 flex items-center justify-center animate-cash-out">
              <span className="text-3xl text-red-400 font-bold">₹↓</span>
            </div>

            <p className="text-red-400 text-xs font-semibold uppercase tracking-widest">
              Cash Withdrawn Successfully
            </p>
            <h2 className="text-4xl font-bold text-red-400 mt-2 animate-cash-out">
              − ₹ {receipt.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </h2>
            <p className="text-slate-400 text-xs mt-1">Please collect your cash</p>

            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 mt-6 text-sm space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Account No</span>
                <span className="font-mono text-white">{account?.accountNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Time</span>
                <span className="text-white">{receipt.time}</span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2">
                <span className="text-slate-400">Remaining Balance</span>
                <span className="font-bold text-white">
                  ₹ {Number(receipt.newBalance).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => setReceipt(null)}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Withdraw Again
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Done → Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h1 className="text-2xl font-bold text-red-400">Cash Withdraw</h1>
            <div className="flex flex-wrap justify-between gap-2 text-slate-400 text-sm mt-2">
              <span>
                Available:{" "}
                <strong className="text-white">
                  ₹ {Number(account?.balance || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </strong>
              </span>
              <span>
                Min. Balance:{" "}
                <strong className="text-slate-200">
                  ₹ {Number(account?.minBalance || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </strong>
              </span>
            </div>

            <div className="mt-6">
              <p className="text-slate-300 text-xs uppercase tracking-wider mb-3">
                Quick Select Amount
              </p>
              <div className="grid grid-cols-4 gap-2">
                {quickAmounts.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(String(val))}
                    className="bg-slate-800 hover:bg-red-600/20 border border-slate-700 hover:border-red-500 text-white py-2 rounded-lg text-sm font-medium transition cursor-pointer"
                  >
                    ₹{val}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleWithdraw} className="mt-6 space-y-5">
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  Enter Withdraw Amount (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 500"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-red-500"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !amount}
                className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Confirm Withdraw
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}