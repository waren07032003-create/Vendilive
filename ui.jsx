export const Loading = () => <p className="muted">Chargement…</p>;
export const ErrorBox = ({ error }) => (error ? <p className="alert" role="alert">{error}</p> : null);
export const Empty = ({ children }) => <p className="empty">{children}</p>;

export const Page = ({ title, action, children }) => (
  <section>
    <div className="page-head"><h1>{title}</h1>{action}</div>
    {children}
  </section>
);

export const Stat = ({ icon: Icon, label, value }) => (
  <div className="card stat">
    <Icon size={22} />
    <div><strong>{value}</strong><small>{label}</small></div>
  </div>
);

export const Field = ({ label, children }) => (
  <label className="field"><span>{label}</span>{children}</label>
);

// Prépare les données d'un état de chargement/erreur commun à plusieurs listes.
export function Status({ loading, error, empty, emptyText }) {
  if (loading) return <Loading />;
  if (error) return <ErrorBox error={error} />;
  if (empty) return <Empty>{emptyText}</Empty>;
  return null;
}
