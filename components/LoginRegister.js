"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const emptyRegistration = { login_name: "", password: "", password_confirm: "", first_name: "", last_name: "", location: "", description: "", occupation: "" };

function Field({ label, name, type = "text", value, onChange, required, placeholder }) {
  return <label className="field"><span>{label}{required && <b> *</b>}</span><input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} /></label>;
}

export default function LoginRegister() {
  const router = useRouter();
  const [login, setLogin] = useState({ login_name: "", password: "" });
  const [registration, setRegistration] = useState(emptyRegistration);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const update = (setter) => (event) => setter((old) => ({ ...old, [event.target.name]: event.target.value }));

  async function submitLogin(event) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    const response = await fetch("/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(login) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setError(data.error || "Could not sign in.");
    router.push(`/users/${data._id}`); router.refresh();
  }
  async function submitRegistration(event) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    if (registration.password !== registration.password_confirm) { setBusy(false); return setError("The two passwords must match."); }
    const { password_confirm, ...payload } = registration;
    const response = await fetch("/user", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json(); setBusy(false);
    if (!response.ok) return setError(data.error || "Could not register.");
    setRegistration(emptyRegistration); setMessage(`Account “${data.login_name}” created. You can sign in now.`);
  }

  return <main className="auth-page"><section className="auth-intro"><div className="wordmark"><i>✦</i> LUMA</div><h1>Keep the moments<br />that matter.</h1><p>A quieter place to share photos, stories, and small discoveries with your people.</p><div className="intro-stat"><strong>Private by default</strong><span>Your images are only shared inside this app.</span></div></section><section className="auth-panel"><div className="auth-heading"><p className="eyebrow">WELCOME TO LUMA</p><h2>Sign in or join us</h2><p>Use the demo account <code>alex / photo123</code> to explore.</p></div>{(error || message) && <p className={`notice ${error ? "error" : "success"}`} role="status">{error || message}</p>}<form onSubmit={submitLogin} className="auth-form"><h3>Sign in</h3><Field label="Login name" name="login_name" value={login.login_name} onChange={update(setLogin)} required placeholder="e.g. alex" /><Field label="Password" name="password" type="password" value={login.password} onChange={update(setLogin)} required placeholder="Your password" /><button className="primary-button" disabled={busy}>{busy ? "Please wait…" : "Login"}</button></form><div className="divider"><span>or create an account</span></div><form onSubmit={submitRegistration} className="registration-form"><div className="form-grid"><Field label="First name" name="first_name" value={registration.first_name} onChange={update(setRegistration)} required /><Field label="Last name" name="last_name" value={registration.last_name} onChange={update(setRegistration)} required /><Field label="Login name" name="login_name" value={registration.login_name} onChange={update(setRegistration)} required /><Field label="Occupation" name="occupation" value={registration.occupation} onChange={update(setRegistration)} /><Field label="Password" name="password" type="password" value={registration.password} onChange={update(setRegistration)} required /><Field label="Confirm password" name="password_confirm" type="password" value={registration.password_confirm} onChange={update(setRegistration)} required /><Field label="Location" name="location" value={registration.location} onChange={update(setRegistration)} /></div><label className="field"><span>About you</span><input name="description" value={registration.description} onChange={update(setRegistration)} placeholder="A short introduction (optional)" /></label><button className="secondary-button" disabled={busy}>Register Me</button></form></section></main>;
}
