import { Link } from 'react-router-dom';
import { Clock, Package, Plus, Radio, ShoppingCart, Users, Wallet } from 'lucide-react';
import { useRows } from '../hooks/useRows';
import { C, T } from '../config/schema';
import { dateFr, fcfa, ORDER_STATUS } from '../utils/format';
import { ErrorBox, Page, Stat } from '../components/ui';

export default function Dashboard() {
  const orders = useRows(T.orders, { order: C.orders.created });
  const products = useRows(T.products);
  const customers = useRows(T.customers);
  const lives = useRows(T.lives, { order: C.lives.started });
  const O = C.orders;

  const valid = orders.data.filter((o) => o[O.status] !== 'cancelled');
  const revenue = valid.reduce((s, o) => s + Number(o[O.total] || 0), 0);
  const todo = orders.data.filter((o) => ['pending', 'confirmed', 'preparing'].includes(o[O.status])).length;

  return (
    <Page title="Tableau de bord">
      <ErrorBox error={orders.error || products.error || customers.error || lives.error} />
      <div className="shortcuts">
        <Link className="btn" to="/produits"><Plus size={18} /> Ajouter un produit</Link>
        <Link className="btn" to="/lives"><Radio size={18} /> Démarrer un Live</Link>
        <Link className="btn" to="/commandes"><ShoppingCart size={18} /> Saisir une commande</Link>
      </div>
      <div className="grid">
        <Stat icon={Wallet} label="Chiffre d’affaires" value={fcfa(revenue)} />
        <Stat icon={ShoppingCart} label="Commandes" value={orders.data.length} />
        <Stat icon={Clock} label="À traiter" value={todo} />
        <Stat icon={Package} label="Produits" value={products.data.length} />
        <Stat icon={Users} label="Clients" value={customers.data.length} />
      </div>
      <h2>Lives récents</h2>
      {lives.data.length === 0 && !lives.loading && <p className="empty">Aucun Live pour l’instant.</p>}
      {lives.data.slice(0, 5).map((l) => (
        <div className="card row" key={l.id}><strong>{l[C.lives.title]}</strong><span className="tag">{l[C.lives.status]}</span><small>{dateFr(l[C.lives.started])}</small></div>
      ))}
      <h2>Dernières commandes</h2>
      {orders.data.length === 0 && !orders.loading && <p className="empty">Aucune commande pour l’instant.</p>}
      {orders.data.slice(0, 5).map((o) => (
        <div className="card row" key={o.id}><strong>{o[O.customer] || 'Client'}</strong><span className="tag">{ORDER_STATUS[o[O.status]] || o[O.status]}</span><small>{fcfa(o[O.total])}</small></div>
      ))}
    </Page>
  );
}
