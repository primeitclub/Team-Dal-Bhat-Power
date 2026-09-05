import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup, loginWithGoogle, createPhoneVerifier, loginWithPhone, savePhoneProfile } from "../services/auth";


export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "phone") {
        if (!confirmation) {
          const verifier = createPhoneVerifier("signup-recaptcha-container");
          setConfirmation(await loginWithPhone(phone, verifier));
        } else {
          const cred = await confirmation.confirm(code);
          await savePhoneProfile(cred.user, name);
        }
      } else {
        await signup(email, password, name);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }

  }

  async function handleGoogle() {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl pt-6 sm:flex sm:gap-12 sm:items-center sm:pt-16">
      {/* Brand hero — desktop left side */}
      <div className="hidden flex-1 text-center sm:block sm:text-left">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_5px_12px_rgba(98,70,234,0.25)]">
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
            <path d="M9.5 11l1.7 1.7 3.3-3.4" />
          </svg>
        </div>
        <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-ink-900">
          Join Nepal's<br />
          <span className="text-brand-700">verified lost &amp; found.</span>
        </h2>
        <p className="mt-3 max-w-md text-base text-ink-500">
          Report a lost or found item, verify the real owner, and hand it over safely.
        </p>
        <div className="mt-8 grid max-w-xs grid-cols-3 gap-4">
          {[
            { num: "1,240", label: "Reunited" },
            { num: "100%", label: "Verified" },
            { num: "24h", label: "Data wipe" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <span className="block text-xl font-extrabold text-ink-900">{s.num}</span>
              <span className="text-[11px] font-semibold text-ink-500">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Form side */}
      <div className="w-full sm:w-[400px] sm:shrink-0">
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Create account</h1>
          <p className="mt-2 text-sm text-ink-500">Phone &amp; email are both required for verified returns.</p>
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-lost-50 px-4 py-2 text-sm text-lost-700">{error}</div>
        )}
        <button type="button" onClick={handleGoogle} disabled={loading} className="mt-6 w-full rounded-full border border-ink-300 bg-white py-3.5 text-sm font-bold text-ink-800 disabled:opacity-50">
          Continue with Google
        </button>
        <div className="my-4 flex items-center gap-3 text-xs text-ink-400"><span className="h-px flex-1 bg-ink-200" />or<span className="h-px flex-1 bg-ink-200" /></div>
        <div className="mb-3 flex gap-2">
          <button type="button" onClick={() => { setMode("phone"); setConfirmation(null); }} className={`flex-1 rounded-full py-2 text-xs font-bold ${mode === "phone" ? "bg-brand-100 text-brand-700" : "bg-ink-100 text-ink-500"}`}>Continue with Phone Number</button>
          <button type="button" onClick={() => setMode("email")} className={`flex-1 rounded-full py-2 text-xs font-bold ${mode === "email" ? "bg-brand-100 text-brand-700" : "bg-ink-100 text-ink-500"}`}>Email</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "phone" ? <div>
            <label className="mb-1 block text-xs font-bold text-ink-700">Phone number</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+977 98XXXXXXXX" required={!confirmation} className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800" />
            {confirmation && <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Verification code" required className="mt-3 w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800" />}
            <div id="signup-recaptcha-container" />
          </div> : <><div>
            <label className="mb-1 block text-xs font-bold text-ink-700">Full name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800"
              placeholder="Sujan Shrestha"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink-700">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800"
              placeholder="you@example.com"
              required
            />
          </div></>}
          <div>
            <label className="mb-1 block text-xs font-bold text-ink-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800"
              placeholder="At least 6 characters"
              required
              minLength={6}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-brand-700 py-3.5 text-sm font-bold text-white shadow-[0_6px_15px_rgba(98,70,234,0.22)] transition hover:bg-brand-800 disabled:opacity-50"
          >
            {loading ? "Checking..." : mode === "phone" && !confirmation ? "Send code" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-500 sm:text-left">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-brand-700 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
