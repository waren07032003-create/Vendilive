import { useRows } from '../hooks/useRows';
import { C, T } from '../config/schema';
import { dateFr, fcfa, PAY_METHODS } from '../utils/format';
import { Page, Status } from '../components/ui';

const Y = C.payments;

export default function Payments() {
  const { data, loading, error } = useRows(T.payments, { order: Y.paidAt });
  return (
    <Page title="Paiements">
      <p className="muted">Affichage des paiements enregistrés. Aucun prestataire Mobile Money n’est connecté : les paiements ne sont pas vérifiés automatiquement.</p>
      <Status loading={loading} error={error} empty={data.length === 0} emptyText="Aucun paiement enregistré." />
      {data.map((p) => (
        <div className="card" key={p.id}>
          <div className="row"><strong className="grow">{fcfa(p[Y.amount])}</strong><span className="tag">{p[Y.status]}</span></div>
          <small>{PAY_METHODS[p[Y.method]] || p[Y.method]} · Réf. {p[Y.reference] || '—'} · {dateFr(p[Y.paidAt])}</small>
        </div>
      ))}
    </Page>
  );
}
