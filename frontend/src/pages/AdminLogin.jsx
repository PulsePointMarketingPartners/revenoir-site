import { useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { http, errMsg } from "../lib/api";
import { useAuth } from "../components/AuthProvider";

export default function AdminLogin() {
  const { user, setUser } = useAuth();
  const [f, setF] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/admin" replace />;
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await http.post("/auth/login", f);
      localStorage.setItem("vrn_token", data?.token ?? "");
      setUser(data?.user ?? false);
    } catch (err) { toast.error(errMsg(err)); }
    finally { setBusy(false); }
  };
  return (
    <main className="min-h-screen grid place-items-center px-6 pt-28 pb-16" data-testid="admin-login-page">
      <form onSubmit={submit} className="w-full max-w-md border border-[var(--line)] bg-[var(--noir-2)] p-10 grid gap-8">
        <div>
          <p className="eyebrow">Owner portal</p>
          <h1 className="mt-4 font-display text-4xl text-[var(--bone)]">Sign in</h1>
        </div>
        <label><span className="field-label">Email</span><input required type="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} data-testid="admin-login-email-input" /></label>
        <label><span className="field-label">Password</span><input required type="password" className="field" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} data-testid="admin-login-password-input" /></label>
        <button disabled={busy} data-testid="admin-login-submit-button" className="bg-[var(--bone)] text-[var(--noir)] py-4 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors duration-500 disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
