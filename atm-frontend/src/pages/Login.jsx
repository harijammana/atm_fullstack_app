import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAtm } from "../api/atmApi";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [accountNo, setAccountNo] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [welcomeName, setWelcomeName] = useState("");

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!accountNo.trim() || !pin.trim()) {
      setError("Please enter both account number and 4-digit PIN.");
      return;
    }

    try {
      setLoading(true);
      const res = await loginAtm({
        accountNo: accountNo.trim(),
        pin: Number(pin),
      });
      loginUser(res.data);
      setWelcomeName(res.data.clientName || "Customer");
      setRedirecting(true);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1300);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Backend is not responding. Please make sure the server is running."
      );
      setLoading(false);
    }
  };

  if (redirecting) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-blue-500/30 rounded-2xl p-10 text-center shadow-2xl animate-pop">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full border-4 border-blue-500/30 border-t-blue-500 animate-spin" />
          <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest mb-2">
            PIN Verified
          </p>
          <h2 className="text-2xl font-bold text-white">
            Welcome, {welcomeName}
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Please wait, loading your ATM Dashboard...
          </p>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-6">
            <div className="bg-blue-500 h-full rounded-full animate-loading-bar" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-600/20 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-wider mb-3">
            SECURE ATM ACCESS
          </div>
          <h1 className="text-2xl font-bold text-white">Bank ATM Portal</h1>
          <p className="text-slate-400 text-sm mt-1">
            Enter your account number &amp; PIN to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Account Number
            </label>
            <input
              type="text"
              value={accountNo}
              onChange={(e) => setAccountNo(e.target.value)}
              placeholder="e.g. 415287103"
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              4-Digit ATM PIN
            </label>
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              placeholder="••••"
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 tracking-widest text-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
          >
            {loading ? "Verifying PIN..." : "Access ATM →"}
          </button>
        </form>
      </div>
    </div>
  );
}