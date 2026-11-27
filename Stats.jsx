import { useRows } from '../hooks/useRows';
import { C, T } from '../config/schema';
import { fcfa } from '../utils/format';
import { Page, Stat, Status } from '../components/ui';
import { ShoppingCart, Wallet } from 'lucide-react';

const O = C.orders, I = C.items, P = C.products;

export default function Stats() {
  const orders = useRows(T.orders, { order: O.created });
  const items = useRows(T.items);
  const products = useRows(T.products);

  const valid = orders.data.filter((o) => o[O.status] !== 'cancelled');
  const revenue = valid.reduce((s, o) => s + Number(o[O.total] || 0), 0);

  // Produits les plus vendus (quantités dans order_items, commandes annulées exclues)
  const okIds = new Set(valid.map((o) => o.id));
  const qty = {};
  items.data.filter((i) => okIds.has(i[I.order])).forEach((i) => { qty[i[I.product]] = (qty[i[I.product]] || 0) + Number(i[I.qty] || 0); });
  const top = Object.entries(qty).sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([id, n]) => ({ name: products.data.find((p) => p.id === id)?.[P.name] || 'Produit supprimé', n }));

  // Ventes des 14 derniers jours
  const days = [...Array(14)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - (13 - k)); return d.toISOString().slice(0, 10); });
  const perDay = days.map((d) => valid.filter((o) => String(o[O.created]).slice(0, 10) === d).reduce((s, o) => s + Number(o[O.total] || 0), 0));
  const max = Math.max(...perDay, 1);

  return (
    <Page title="Statistiques">
      <Status loading={orders.loading} error={orders.error || items.error || products.error} />
      <div className="grid">
        <Stat icon={Wallet} label="Chiffre d’affaires" value={fcfa(revenue)} />
        <Stat icon={ShoppingCart} label="Commandes (hors annulées)" value={valid.length} />
      </div>
      <h2>Ventes des 14 derniers jours</h2>
      <div className="card bars" role="img" aria-label="Ventes par jour">
        {perDay.map((v, k) => <div key={days[k]} className="bar" title={`${days[k]} : ${fcfa(v)}`} style={{ height: `${(v / max) * 100}%` }} />)}
      </div>
      <h2>Produits les plus vendus</h2>
      {top.length === 0 && <p className="empty">Pas encore de ventes à analyser.</p>}
      {top.map((t) => <div className="card row" key={t.name}><strong className="grow">{t.name}</strong><span className="tag">{t.n} vendu(s)</span></div>)}
    </Page>
  );
}
