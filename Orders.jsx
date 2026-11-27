import { useState } from 'react';
import { supabase } from '../supabase';
import { useRows } from '../hooks/useRows';
import { C, RPC, T } from '../config/schema';
import { dateFr, fcfa, frError, ORDER_STATUS } from '../utils/format';
import { ErrorBox, Field, Page, Status } from '../components/ui';

const P = C.products, O = C.orders, L = C.lives;
const blank = { live: '', product: '', qty: 1, name: '', phone: '', notes: '' };

export default function Orders() {
  const orders = useRows(T.orders, { order: O.created });
  const products = useRows(T.products, { order: P.name, ascending: true });
  const lives = useRows(T.lives, { order: L.started });
  const [f, setF] = useState(blank);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const available = products.data.filter((p) => p[P.active] !== false);
  const prod = available.find((p) => p.id === f.product);
  const estimate = prod ? Number(prod[P.price]) * Number(f.qty || 0) : 0;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    // Le total final est calculé par la fonction Supabase, pas par le navigateur.
    const { error } = await supabase.rpc(RPC.name, {
      p_items: [{ [RPC.itemKeys.product]: f.product, [RPC.itemKeys.qty]: Number(f.qty) }],
      p_live_session_id: f.live || null,
      p_customer_id: null,
      p_customer_name: f.name.trim(),
      p_customer_phone: f.phone.trim() || null,
      p_notes: f.notes.trim() || null,
    });
    setBusy(false);
    if (error) return setMsg({ ok: false, t: frError(error) });
    setMsg({ ok: true, t: 'Commande enregistrée.' });
    setF({ ...blank, live: f.live });
    orders.reload(); products.reload();
  };
  const setStatus = async (id, status) => {
    const { error } = await supabase.from(T.orders).update({ [O.status]: status }).eq('id', id);
    if (error) setMsg({ ok: false, t: frError(error) });
    orders.reload();
  };

  return (
    <Page title="Commandes">
      <form className="card form" onSubmit={submit}>
        <Field label="Live (facultatif)">
          <select value={f.live} onChange={set('live')}>
            <option value="">Aucun Live</option>
            {lives.data.map((l) => <option key={l.id} value={l.id}>{l[L.title]}{l[L.status] === L.liveValue ? ' (en cours)' : ''}</option>)}
          </select>
        </Field>
        <Field label="Produit">
          <select value={f.product} onChange={set('product')} required>
            <option value="">Choisir un produit</option>
            {available.map((p) => <option key={p.id} value={p.id}>{p[P.name]} · {fcfa(p[P.price])} · {p[P.stock]} dispo</option>)}
          </select>
        </Field>
        <Field label="Quantité"><input type="number" min="1" value={f.qty} onChange={set('qty')} required /></Field>
        <Field label="Client (nom ou pseudo)"><input value={f.name} onChange={set('name')} required /></Field>
        <Field label="Téléphone"><input type="tel" value={f.phone} onChange={set('phone')} /></Field>
        <Field label="Note"><input value={f.notes} onChange={set('notes')} /></Field>
        {prod && <p className="muted">Estimation : {fcfa(estimate)} (le total final est calculé par Supabase)</p>}
        {msg && <p className={msg.ok ? 'ok' : 'alert'} role="alert">{msg.t}</p>}
        <button className="btn big" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer la commande'}</button>
      </form>
      <ErrorBox error={products.error || lives.error} />
      <h2>Toutes les commandes</h2>
      <Status loading={orders.loading} error={orders.error} empty={orders.data.length === 0} emptyText="Aucune commande pour l’instant." />
      {orders.data.map((o) => (
        <div className="card" key={o.id}>
          <div className="row"><strong className="grow">{o[O.customer] || 'Client'}</strong><strong>{fcfa(o[O.total])}</strong></div>
          <small>{o[O.phone] || 'Sans téléphone'} · {dateFr(o[O.created])}</small>
          <select value={o[O.status]} onChange={(e) => setStatus(o.id, e.target.value)}>
            {Object.entries(ORDER_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      ))}
    </Page>
  );
}
