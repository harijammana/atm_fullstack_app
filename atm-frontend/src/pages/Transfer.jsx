import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import { transferAmount } from "../api/atmApi";

export default function Transfer() {
  const { account, updateAccount } = useAuth();
  const navigate = useNavigate();

  const [toAccountNo, setToAccountNo] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [failedReceipt, setFailedReceipt] = useState(null);

  const quickAmounts = [500, 1000, 2000, 5000];

  const handleTransfer = async (e) => {
    e.preventDefault();
    setError("");
    setFailedReceipt(null);

    const trimmedTo = toAccountNo.trim();
    const numAmount = Number(amount);

    if (!trimmedTo) {
      setError("Please enter the receiver's account number.");
      return;
    }
    if (trimmedTo === account?.accountNo) {
      setError("You cannot transfer funds to your own account.");
      return;
    }
    if (!numAmount || numAmount <= 0) {
      setError("Please enter a valid transfer amount.");
      return;
    }

    try {
      setLoading(true);
      const res = await transferAmount({
        fromAccountNo: account.accountNo,
        toAccountNo: trimmedTo,
        amount: numAmount,
      });

      setTimeout(() => {
        updateAccount(res.data);
        setReceipt({
          toAccountNo: trimmedTo,
          amount: numAmount,
          newBalance: res.data.balance,
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
        setToAccountNo("");
        setAmount("");
        setLoading(false);
      }, 700);
    } catch (err) {
      const reason =
        err.response?.data?.error ||
        "Transfer failed. Please check the receiver's account and your balance.";

      setTimeout(() => {
        setFailedReceipt({
          toAccountNo: trimmedTo,
          amount: numAmount,
          reason,
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
        setLoading(false);
      }, 700);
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
          <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-10 text-center shadow-xl animate-pop">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full border-4 border-blue-500/30 border-t-blue-400 animate-spin" />
            <h2 className="text-xl font-bold text-blue-400">Transferring Funds...</h2>
            <p className="text-slate-400 text-sm mt-2">
              Please wait while we verify and process your transfer
            </p>
          </div>
        ) : receipt ? (
          <div className="bg-slate-900 border border-blue-500/40 rounded-2xl p-8 text-center shadow-2xl animate-pop">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center animate-cash-out">
              <span className="text-3xl text-blue-400 font-bold">⇄</span>
            </div>

            <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest">
              Fund Transfer Successful
            </p>
            <h2 className="text-4xl font-bold text-blue-400 mt-2 animate-cash-out">
              − ₹ {receipt.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Sent to A/C {receipt.toAccountNo}
            </p>

            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 mt-6 text-sm space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">From Account</span>
                <span className="font-mono text-white">{account?.accountNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">To Account</span>
                <span className="font-mono text-blue-300">{receipt.toAccountNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Time</span>
                <span className="text-white">{receipt.time}</span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2">
                <span className="text-slate-400">Updated Balance</span>
                <span className="font-bold text-emerald-400">
                  ₹{" "}
                  {Number(receipt.newBalance).toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => setReceipt(null)}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                New Transfer
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Done → Dashboard
              </button>
            </div>
          </div>
        ) : failedReceipt ? (
          <div className="bg-slate-900 border border-red-500/40 rounded-2xl p-8 text-center shadow-2xl animate-pop">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-500/20 border-2 border-red-400 flex items-center justify-center animate-shake">
              <span className="text-4xl text-red-400 font-bold">✕</span>
            </div>

            <p className="text-red-400 text-xs font-semibold uppercase tracking-widest">
              Transaction Declined
            </p>
            <h2 className="text-3xl font-bold text-red-400 mt-2 animate-shake">
              Transfer Failed
            </h2>

            <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm px-4 py-3 rounded-xl mt-4">
              {failedReceipt.reason}
            </div>

            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 mt-5 text-sm space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">From Account</span>
                <span className="font-mono text-white">{account?.accountNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">To Account</span>
                <span className="font-mono text-red-300">{failedReceipt.toAccountNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Attempted Amount</span>
                <span className="text-white font-semibold">
                  ₹{" "}
                  {failedReceipt.amount.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2">
                <span className="text-slate-400">Status</span>
                <span className="font-bold text-red-400">FAILED (No amount deducted)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={() => setFailedReceipt(null)}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Try Again
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h1 className="text-2xl font-bold text-blue-400">Fund Transfer</h1>
            <p className="text-slate-400 text-sm mt-1">
              Available Balance:{" "}
              <strong className="text-white">
                ₹{" "}
                {Number(account?.balance || 0).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })}
              </strong>
            </p>

            <form onSubmit={handleTransfer} className="mt-6 space-y-5">
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  From Account
                </label>
                <input
                  type="text"
                  value={account?.accountNo || ""}
                  readOnly
                  className="w-full bg-slate-800/50 border border-slate-700 text-slate-400 rounded-xl px-4 py-3 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  To Account Number
                </label>
                <input
                  type="text"
                  value={toAccountNo}
                  onChange={(e) => setToAccountNo(e.target.value)}
                  placeholder="Enter receiver account number"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <p className="text-slate-300 text-xs uppercase tracking-wider mb-3">
                  Quick Select Amount
                </p>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {quickAmounts.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(String(val))}
                      className="bg-slate-800 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500 text-white py-2 rounded-lg text-sm font-medium transition cursor-pointer"
                    >
                      ₹{val}
                    </button>
                  ))}
                </div>

                <label className="block text-slate-300 text-sm font-medium mb-2">
                  Transfer Amount (₹)
                </label>
                <input
                  type="number"
                  min="1"
                  step="any"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 1000"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl animate-shake">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !toAccountNo.trim() || !amount}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Send Money
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}