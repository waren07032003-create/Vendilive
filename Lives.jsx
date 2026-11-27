import { useState } from 'react';
import { Play, Square } from 'lucide-react';
import { supabase } from '../supabase';
import { useAuth } from '../hooks/useAuth';
import { useRows } from '../hooks/useRows';
import { C, OWNER, T } from '../config/schema';
import { dateFr, fcfa, frError, ORDER_STATUS } from '../utils/format';
import { ErrorBox, Page, Status } from '../components/ui';

const L = C.lives, O = C.orders;

export default function Lives() {
  const { user } = useAuth();
  const lives = useRows(T.lives, { order: L.started });
  const orders = useRows(T.orders, { order: O.created });
  const [title, setTitle] = useState('');
  const [open, setOpen] = useState(null);
  const [err, setErr] = useState(null);

  const start = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from(T.lives).insert({
      [L.title]: title.trim(), [L.status]: L.liveValue, [L.started]: new Date().toISOString(), ...(OWNER ? { [OWNER]: user.id } : {}),
    });
    if (error) return setErr(frError(error));
    setErr(null); setTitle(''); lives.reload();
  };
  const end = async (id) => {
    const { error } = await supabase.from(T.lives).update({ [L.status]: L.endedValue, [L.ended]: new Date().toISOString() }).eq('id', id);
    if (error) setErr(frError(error));
    lives.reload();
  };

  const running = lives.data.filter((l) => l[L.status] === L.liveValue);
  const done = lives.data.filter((l) => l[L.status] !== L.liveValue);
  const card = (l) => {
    const mine = orders.data.filter((o) => o[O.live] === l.id);
    const total = mine.filter((o) => o[O.status] !== 'cancelled').reduce((s, o) => s + Number(o[O.total] || 0), 0);
    return (
      <div className="card" key={l.id}>
        <div className="row">
          <div className="grow"><strong>{l[L.title]}</strong><small>{dateFr(l[L.started])}{l[L.ended] ? ` → ${dateFr(l[L.ended])}` : ''}</small></div>
          <span className="tag">{mine.length} commande(s) · {fcfa(total)}</span>
          {l[L.status] === L.liveValue && <button className="btn ghost" onClick={() => end(l.id)}><Square size={16} /> Terminer</button>}
        </div>
        <button className="link" onClick={() => setOpen(open === l.id ? null : l.id)}>{open === l.id ? 'Masquer les commandes' : 'Voir les commandes'}</button>
        {open === l.id && (mine.length === 0 ? <p className="empty">Aucune commande liée à ce Live.</p> : mine.map((o) => (
          <div className="line" key={o.id}><span>{o[O.customer] || 'Client'}</span><span className="tag">{ORDER_STATUS[o[O.status]] || o[O.status]}</span><small>{fcfa(o[O.total])}</small></div>
        )))}
      </div>
    );
  };

  return (
    <Page title="Lives">
      <ErrorBox error={err} />
      <form className="card form inline" onSubmit={start}>
        <input placeholder="Titre du Live TikTok" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <button className="btn"><Play size={18} /> Démarrer</button>
      </form>
      <Status loading={lives.loading} error={lives.error} empty={lives.data.length === 0} emptyText="Aucun Live. Donne un titre à ta session puis démarre-la." />
      {running.length > 0 && <h2>En cours</h2>}{running.map(card)}
      {done.length > 0 && <h2>Terminés</h2>}{done.map(card)}
    </Page>
  );
}
