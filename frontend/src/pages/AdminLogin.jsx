import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    if (!username.trim() || !password) {
      setError("Please enter your username and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://discover-massage-backend.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            username: username.trim(),
            password: password,
          }),
        },
      );

      if (!response.ok) {
        setError("Invalid username or password. Please try again.");
        return;
      }

      const token = await response.text();

      localStorage.setItem("token", token);
      navigate("/admin");
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F3ED] flex items-center justify-center px-4 py-8 md:p-8">
      <div className="w-full max-w-6xl min-h-[650px] grid grid-cols-1 md:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-[0_20px_70px_rgba(89,67,51,0.12)] border border-[#EDE4DA]">
        {/* Left Side - Brand */}
        <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-[#594333] p-12 lg:p-16 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full border border-white/40" />
            <div className="absolute top-10 -left-10 w-60 h-60 rounded-full border border-white/30" />
            <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full border border-white/30" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center border border-white/20">
                <Sparkles size={22} />
              </div>

              <div>
                <h2 className="text-lg font-serif font-bold tracking-wide">
                  Discover
                </h2>
                <p className="text-[10px] uppercase tracking-[3px] text-[#DCC5A8]">
                  Massage Therapist
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <p className="text-[#DCC5A8] uppercase tracking-[4px] text-xs font-semibold mb-6">
              Admin Portal
            </p>

            <h1 className="text-4xl lg:text-5xl font-serif font-bold leading-tight">
              Manage Your
              <span className="block text-[#D6B58E] italic mt-2">
                Wellness Business.
              </span>
            </h1>

            <p className="text-white/70 leading-8 mt-7 text-sm lg:text-base">
              Welcome to your management dashboard. Manage services, pricing and
              customer enquiries from one place.
            </p>

            <div className="mt-10 flex items-center gap-4 border-t border-white/20 pt-7">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <ShieldCheck size={24} className="text-[#D6B58E]" />
              </div>

              <div>
                <p className="font-semibold text-sm">Secure Admin Access</p>
                <p className="text-xs text-white/60 mt-1">
                  Authorized management portal
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-xs text-white/50">
            © 2026 Discover Massage Therapist
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center p-7 sm:p-12 lg:p-16">
          <div className="w-full max-w-md">
            {/* Mobile Brand */}
            <div className="md:hidden text-center mb-10">
              <div className="w-14 h-14 rounded-2xl bg-[#594333] text-white flex items-center justify-center mx-auto mb-4">
                <Sparkles size={26} />
              </div>

              <h2 className="text-xl font-serif font-bold text-[#594333]">
                Discover
              </h2>

              <p className="text-[10px] uppercase tracking-[3px] text-[#A17C52] mt-1">
                Massage Therapist
              </p>
            </div>

            <div className="mb-9">
              <div className="inline-flex items-center gap-2 text-[#A17C52] bg-[#F5EEE7] rounded-full px-4 py-2 mb-6">
                <LockKeyhole size={14} />
                <span className="text-xs font-semibold tracking-wide">
                  SECURE LOGIN
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#594333]">
                Welcome Back
              </h2>

              <p className="text-gray-500 text-sm leading-6 mt-3">
                Sign in to access your admin dashboard and manage your business.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Username
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17C52]"
                  />

                  <input
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your username"
                    autoComplete="username"
                    required
                    className="w-full bg-[#FAF8F5] border border-[#E8DED0] rounded-xl py-4 pl-12 pr-4 text-sm text-[#594333] outline-none focus:border-[#A17C52] focus:ring-4 focus:ring-[#A17C52]/10 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-[#594333] mb-2">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17C52]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full bg-[#FAF8F5] border border-[#E8DED0] rounded-xl py-4 pl-12 pr-12 text-sm text-[#594333] outline-none focus:border-[#A17C52] focus:ring-4 focus:ring-[#A17C52]/10 transition-all duration-300"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A17C52] hover:text-[#594333] transition-colors"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-100 text-red-600 rounded-xl px-4 py-3 text-sm"
                >
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-[#594333] hover:bg-[#806342] disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-sm shadow-lg shadow-[#594333]/15 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-9 pt-6 border-t border-[#EEE7DF] text-center">
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <ShieldCheck size={15} />

                <p className="text-xs">Protected Admin Access</p>
              </div>

              <p className="text-[11px] text-gray-400 mt-4">
                © 2026 Discover Massage Therapist
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AdminLogin;
