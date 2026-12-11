import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar";
import { useAuth } from "../context/AuthContext";
import { changeAtmPin } from "../api/atmApi";

export default function ChangePin() {
  const { account, logoutUser } = useAuth();
  const navigate = useNavigate();

  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (oldPin.length !== 4 || newPin.length !== 4) {
      setError("Please enter a 4-digit PIN for both old and new PIN.");
      return;
    }
    if (newPin !== confirmPin) {
      setError("New PIN and Confirm PIN do not match.");
      return;
    }
    if (oldPin === newPin) {
      setError("New PIN must be different from the old PIN.");
      return;
    }

    try {
      setLoading(true);
      const res = await changeAtmPin({
        accountNo: account.accountNo,
        oldPin: Number(oldPin),
        newPin: Number(newPin),
      });

      setTimeout(() => {
        setReceipt({
          message: res.data.message || "PIN updated successfully!",
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
        setOldPin("");
        setNewPin("");
        setConfirmPin("");
        setLoading(false);
      }, 700);
    } catch (err) {
      setError(err.response?.data?.error || "PIN update failed. Please try again.");
      setLoading(false);
    }
  };

  const handleRelogin = () => {
    logoutUser();
    navigate("/");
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
          <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-10 text-center shadow-xl animate-pop">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full border-4 border-amber-500/30 border-t-amber-400 animate-spin" />
            <h2 className="text-xl font-bold text-amber-400">
              Updating Security PIN...
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Please wait while we encrypt and save your new PIN
            </p>
          </div>
        ) : receipt ? (
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-8 text-center shadow-2xl animate-pop">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center animate-cash-in">
              <span className="text-4xl text-amber-400 font-bold">✓</span>
            </div>

            <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest">
              Security Update Complete
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 animate-cash-in">
              {receipt.message}
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Use your new 4-digit PIN for future logins
            </p>

            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 mt-6 text-sm space-y-2 text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Account No</span>
                <span className="font-mono text-white">{account?.accountNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PIN Status</span>
                <span className="text-emerald-400 font-semibold">Active &amp; Updated</span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-2">
                <span className="text-slate-400">Updated At</span>
                <span className="text-white">{receipt.time}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                onClick={handleRelogin}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Test New PIN Login
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Done → Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h1 className="text-2xl font-bold text-amber-400">Change ATM PIN</h1>
            <p className="text-slate-400 text-sm mt-1">
              Update your 4-digit security PIN for A/C {account?.accountNo}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  Current 4-Digit PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={oldPin}
                  onChange={(e) => setOldPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 tracking-widest text-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  New 4-Digit PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 tracking-widest text-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  Confirm New PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••"
                  className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 tracking-widest text-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={
                  loading ||
                  oldPin.length !== 4 ||
                  newPin.length !== 4 ||
                  confirmPin.length !== 4
                }
                className="w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
              >
                Update PIN
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}