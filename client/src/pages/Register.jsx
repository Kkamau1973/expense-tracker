import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(name, email, password);
    if (ok) navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bone-50 px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-semibold text-ink-950">Ledger</h1>
          <p className="text-xs font-mono uppercase tracking-widest text-copper-600 mt-1">
            Create your account
          </p>
        </div>
        <form onSubmit={handleSubmit} className="border border-ink-950/15 bg-white/60 p-6 space-y-4">
          {error && <p className="text-sm text-red-700 font-mono">{error}</p>}
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-ink-950/20 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-copper-500"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-ink-950/20 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-copper-500"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-widest text-ink-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border border-ink-950/20 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-copper-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-ink-950 text-bone-50 px-4 py-2.5 hover:bg-ink-800 transition-colors"
          >
            Create account
          </button>
        </form>
        <p className="text-center text-sm text-ink-700 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="underline text-copper-600">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
