import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { useAuth } from '../hooks/useAuth';
import { C, T } from '../config/schema';
import { frError } from '../utils/format';
import { Field, Page } from '../components/ui';

const R = C.profiles;

export default function SettingsPage() {
  const { user } = useAuth();
  const [f, setF] = useState({ name: '', shop: '', phone: '' });
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    supabase.from(T.profiles).select('*').eq('id', user.id).maybeSingle().then(({ data, error }) => {
      if (error) return setMsg({ ok: false, t: frError(error) });
      if (data) setF({ name: data[R.name] || '', shop: data[R.shop] || '', phone: data[R.phone] || '' });
    });
  }, [user.id]);

  const save = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from(T.profiles).upsert({ id: user.id, [R.name]: f.name, [R.shop]: f.shop, [R.phone]: f.phone });
    setMsg(error ? { ok: false, t: frError(error) } : { ok: true, t: 'Paramètres enregistrés.' });
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <Page title="Paramètres">
      <form className="card form" onSubmit={save}>
        <p className="muted">Compte : {user.email}</p>
        <Field label="Nom"><input value={f.name} onChange={set('name')} /></Field>
        <Field label="Nom de la boutique"><input value={f.shop} onChange={set('shop')} /></Field>
        <Field label="Téléphone"><input type="tel" value={f.phone} onChange={set('phone')} /></Field>
        {msg && <p className={msg.ok ? 'ok' : 'alert'} role="alert">{msg.t}</p>}
        <button className="btn">Enregistrer</button>
      </form>
      <button className="btn ghost" onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
    </Page>
  );
}
