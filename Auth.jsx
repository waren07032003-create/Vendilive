import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { useAuth } from '../hooks/useAuth';
import { Field } from '../components/ui';
import Logo from '../components/Logo';

const MESSAGES = {
  'Invalid login credentials': 'E-mail ou mot de passe incorrect.',
  'User already registered': 'Un compte existe déjà avec cet e-mail.',
  'Email not confirmed': 'Confirme ton e-mail avant de te connecter.',
};

export default function Auth({ mode }) {
  const { session } = useAuth();
  const register = mode === 'register';
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  if (session) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const { data, error } = register
      ? await supabase.auth.signUp({ email: f.email, password: f.password, options: { data: { full_name: f.name } } })
      : await supabase.auth.signInWithPassword({ email: f.email, password: f.password });
    setBusy(false);
    if (error) return setMsg({ ok: false, t: MESSAGES[error.message] || error.message });
    if (register && !data.session) setMsg({ ok: true, t: 'Compte créé. Vérifie ta boîte e-mail pour confirmer, puis connecte-toi.' });
  };

  return (
    <div className="center">
      <form className="card auth" onSubmit={submit}>
        <div className="auth-logo"><Logo size={72} /><h1>VendiLive</h1></div>
        {register && <Field label="Nom"><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></Field>}
        <Field label="E-mail"><input type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></Field>
        <Field label="Mot de passe"><input type="password" minLength={6} autoComplete={register ? 'new-password' : 'current-password'} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></Field>
        {msg && <p className={msg.ok ? 'ok' : 'alert'} role="alert">{msg.t}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Patiente…' : register ? 'Créer mon compte' : 'Se connecter'}</button>
        <p className="muted center-text">
          {register ? <>Déjà inscrit ? <Link to="/connexion">Se connecter</Link></> : <>Pas encore de compte ? <Link to="/inscription">S’inscrire</Link></>}
        </p>
      </form>
    </div>
  );
}
