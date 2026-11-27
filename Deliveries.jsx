import { useState } from 'react';
import { supabase } from '../supabase';
import { useRows } from '../hooks/useRows';
import { C, DELIVERY_STATUS, T } from '../config/schema';
import { frError } from '../utils/format';
import { ErrorBox, Page, Status } from '../components/ui';

const D = C.deliveries;

export default function Deliveries() {
  const { data, loading, error, reload } = useRows(T.deliveries);
  const [err, setErr] = useState(null);
  const setStatus = async (id, status) => {
    const { error: e } = await supabase.from(T.deliveries).update({ [D.status]: status }).eq('id', id);
    setErr(frError(e)); reload();
  };
  return (
    <Page title="Livraisons">
      <ErrorBox error={err} />
      <Status loading={loading} error={error} empty={data.length === 0} emptyText="Aucune livraison enregistrée." />
      {data.map((d) => (
        <div className="card" key={d.id}>
          <strong>{d[D.name] || 'Destinataire'}</strong>
          <small>{d[D.phone] || 'Sans téléphone'}</small>
          <small>{[d[D.address], d[D.city], d[D.country]].filter(Boolean).join(', ') || 'Pas d’adresse'}</small>
          <small>Suivi : {d[D.tracking] || '—'}{d[D.notes] ? ` · ${d[D.notes]}` : ''}</small>
          <select value={d[D.status] || ''} onChange={(e) => setStatus(d.id, e.target.value)}>
            {Object.entries(DELIVERY_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      ))}
    </Page>
  );
}
