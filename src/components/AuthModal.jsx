import { useState, useRef, useEffect } from "react";
import { X, Mail, Lock, User, Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function AuthModal({ isOpen, onClose, onAuth, mode: initialMode = "login" }) {
  const [mode, setMode] = useState(initialMode); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  const resetForm = () => {
    setEmail(""); setPassword(""); setName(""); setError(""); setShowPassword(false);
  };

  const switchMode = (newMode) => {
    resetForm();
    setMode(newMode);
  };

  if (!isOpen) return null;

  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem("kickrift_users")) || [];
    } catch { return []; }
  };

  const saveUsers = (users) => {
    localStorage.setItem("kickrift_users", JSON.stringify(users));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate network delay
    timerRef.current = setTimeout(() => {
      const users = getUsers();

      if (mode === "signup") {
        // Validate
        if (!name.trim()) { setError("Please enter your full name."); setLoading(false); return; }
        if (!email.trim()) { setError("Please enter your email address."); setLoading(false); return; }
        if (!password.trim()) { setError("Please create a password."); setLoading(false); return; }
        if (password.length < 6) { setError("Password must be at least 6 characters."); setLoading(false); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Please enter a valid email address."); setLoading(false); return; }

        // Check duplicate
        const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (existing) { setError("An account with this email already exists."); setLoading(false); return; }

        // Create account
        const newUser = {
          id: `USR-${Date.now()}`,
          name: name.trim(),
          email: email.toLowerCase().trim(),
          password: password, // In production, this would be hashed server-side
          createdAt: new Date().toISOString(),
        };
        const updatedUsers = [...users, newUser];
        saveUsers(updatedUsers);

        // Log in
        const safeUser = { ...newUser };
        delete safeUser.password;
        onAuth(safeUser);
        setLoading(false);
        resetForm();
      } else {
        // Login
        if (!email.trim()) { setError("Please enter your email address."); setLoading(false); return; }
        if (!password.trim()) { setError("Please enter your password."); setLoading(false); return; }

        const user = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (!user) { setError("Invalid email or password. Please try again."); setLoading(false); return; }

        const safeUser = { ...user };
        delete safeUser.password;
        onAuth(safeUser);
        setLoading(false);
        resetForm();
      }
    }, 600);
  };

  return (
    <div className="as-overlay flex items-center justify-center p-4 z-[70]" onClick={onClose}>
      <div className="bg-ink-2 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl relative border border-white/10" onClick={(e) => e.stopPropagation()}>
        <button
          className="absolute top-4 right-4 as-icon-btn z-10 bg-ink-3 border border-white/10 text-cream"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="bg-ink-3 p-6 pb-5 border-b border-white/10 text-center">
          <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-3">
            <ShieldCheck size={28} className="text-gold" />
          </div>
          <h3 className="as-serif text-2xl font-medium text-cream">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h3>
          <p className="text-xs text-cream/40 mt-1 font-semibold">
            {mode === "login" ? "Sign in to access your collection" : "Join Kickrift for early access & loyalty rewards"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="text-xs text-red-400 font-semibold bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg">
              {error}
            </div>
          )}

          {mode === "signup" && (
            <div>
              <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1.5">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/30 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Your full name"
                  className="as-input !pl-10 text-xs bg-ink-3 border-white/10"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1.5">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/30 pointer-events-none" />
              <input
                type="email"
                placeholder="you@email.com"
                className="as-input !pl-10 text-xs bg-ink-3 border-white/10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-cream/40 uppercase mb-1.5">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/30 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder={mode === "signup" ? "Create a password (6+ chars)" : "Enter your password"}
                className="as-input !pl-10 !pr-10 text-xs bg-ink-3 border-white/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/30 hover:text-cream"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-gold justify-center w-full py-3.5 text-sm font-bold mt-2"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                {mode === "login" ? "Signing in..." : "Creating account..."}
              </span>
            ) : (
              mode === "login" ? "Sign In" : "Create Account"
            )}
          </button>

          <div className="text-center pt-2">
            {mode === "login" ? (
              <p className="text-xs text-cream/40 font-semibold">
                Don&apos;t have an account?{" "}
                <button type="button" className="text-gold-light hover:text-gold font-bold" onClick={() => switchMode("signup")}>
                  Sign Up
                </button>
              </p>
            ) : (
              <p className="text-xs text-cream/40 font-semibold">
                Already have an account?{" "}
                <button type="button" className="text-gold-light hover:text-gold font-bold" onClick={() => switchMode("login")}>
                  Sign In
                </button>
              </p>
            )}
          </div>
        </form>

        <div className="px-6 pb-5 text-center">
          <p className="text-[10px] text-cream/25 font-semibold">
            By continuing, you agree to Kickrift&apos;s Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
