import { useState } from 'react';
import { Pencil, Plus, Power } from 'lucide-react';
import { supabase } from '../supabase';
import { useAuth } from '../hooks/useAuth';
import { useRows } from '../hooks/useRows';
import { C, LOW_STOCK, OWNER, T } from '../config/schema';
import { fcfa, frError } from '../utils/format';
import { ErrorBox, Field, Page, Status } from '../components/ui';

const P = C.products;
const blank = { name: '', description: '', reference: '', price: '', stock: '', image: '' };

export default function Products() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useRows(T.products, { order: 'created_at' });
  const [form, setForm] = useState(null); // null = fermé ; { id?, ...champs }
  const [q, setQ] = useState('');
  const [err, setErr] = useState(null);

  const list = data.filter((p) => `${p[P.name]} ${p[P.reference] || ''}`.toLowerCase().includes(q.toLowerCase()));
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    const row = {
      [P.name]: form.name.trim(), [P.description]: form.description || null, [P.reference]: form.reference || null,
      [P.price]: Number(form.price), [P.stock]: Number(form.stock), [P.image]: form.image || null,
    };
    const res = form.id
      ? await supabase.from(T.products).update(row).eq('id', form.id)
      : await supabase.from(T.products).insert({ ...row, ...(OWNER ? { [OWNER]: user.id } : {}) });
    if (res.error) return setErr(frError(res.error));
    setErr(null); setForm(null); reload();
  };
  const toggle = async (p) => {
    const { error: e } = await supabase.from(T.products).update({ [P.active]: !(p[P.active] !== false) }).eq('id', p.id);
    if (e) setErr(frError(e));
    reload();
  };
  const edit = (p) => setForm({ id: p.id, name: p[P.name] || '', description: p[P.description] || '', reference: p[P.reference] || '', price: p[P.price] ?? '', stock: p[P.stock] ?? '', image: p[P.image] || '' });

  return (
    <Page title="Produits" action={<button className="btn" onClick={() => setForm({ ...blank })}><Plus size={18} /> Nouveau</button>}>
      <ErrorBox error={err} />
      {form && (
        <form className="card form" onSubmit={save}>
          <Field label="Nom"><input value={form.name} onChange={set('name')} required /></Field>
          <Field label="Référence"><input value={form.reference} onChange={set('reference')} /></Field>
          <Field label="Prix (FCFA)"><input type="number" min="0" value={form.price} onChange={set('price')} required /></Field>
          <Field label="Stock"><input type="number" min="0" value={form.stock} onChange={set('stock')} required /></Field>
          <Field label="Image (lien)"><input type="url" value={form.image} onChange={set('image')} /></Field>
          <Field label="Description"><textarea rows={2} value={form.description} onChange={set('description')} /></Field>
          <div className="actions"><button className="btn">Enregistrer</button><button type="button" className="btn ghost" onClick={() => setForm(null)}>Annuler</button></div>
        </form>
      )}
      <input className="search" placeholder="Rechercher un produit" value={q} onChange={(e) => setQ(e.target.value)} />
      <Status loading={loading} error={error} empty={list.length === 0} emptyText="Aucun produit. Ajoute ton premier article pour commencer." />
      {list.map((p) => {
        const low = Number(p[P.stock]) <= LOW_STOCK;
        const active = p[P.active] !== false;
        return (
          <div className={`card row ${active ? '' : 'off'}`} key={p.id}>
            {p[P.image] && <img className="thumb" src={p[P.image]} alt="" />}
            <div className="grow"><strong>{p[P.name]}</strong><small>{p[P.reference] || 'Sans référence'} · {fcfa(p[P.price])}</small></div>
            <span className={low ? 'tag warn' : 'tag'}>{p[P.stock]} en stock{low ? ' · faible' : ''}</span>
            <button className="icon" aria-label="Modifier" onClick={() => edit(p)}><Pencil size={18} /></button>
            <button className="icon" aria-label={active ? 'Désactiver' : 'Activer'} onClick={() => toggle(p)}><Power size={18} /></button>
          </div>
        );
      })}
    </Page>
  );
}
