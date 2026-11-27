import { useRows } from '../hooks/useRows';
import { C, T } from '../config/schema';
import { fcfa } from '../utils/format';
import { Page, Status } from '../components/ui';

const K = C.customers, O = C.orders;

export default function Customers() {
  const customers = useRows(T.customers, { order: K.name, ascending: true });
  const orders = useRows(T.orders);

  return (
    <Page title="Clients">
      <Status loading={customers.loading} error={customers.error || orders.error} empty={customers.data.length === 0} emptyText="Aucun client enregistré pour l’instant." />
      {customers.data.map((c) => {
        const mine = orders.data.filter((o) => o[O.customerId] === c.id);
        const total = mine.filter((o) => o[O.status] !== 'cancelled').reduce((s, o) => s + Number(o[O.total] || 0), 0);
        return (
          <div className="card" key={c.id}>
            <div className="row"><strong className="grow">{c[K.name]}</strong><span className="tag">{mine.length} commande(s) · {fcfa(total)}</span></div>
            <small>{[c[K.phone], c[K.email]].filter(Boolean).join(' · ') || 'Pas de contact'}</small>
            <small>{[c[K.address], c[K.city], c[K.country]].filter(Boolean).join(', ') || 'Pas d’adresse'}</small>
          </div>
        );
      })}
    </Page>
  );
}
