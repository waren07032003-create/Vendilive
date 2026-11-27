export const fcfa = (n) => `${Number(n || 0).toLocaleString('fr-FR')} FCFA`;
export const dateFr = (d) => (d ? new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—');

export const ORDER_STATUS = {
  pending: 'En attente', confirmed: 'Confirmée', preparing: 'En préparation',
  shipped: 'Expédiée', delivered: 'Livrée', cancelled: 'Annulée',
};
export const PAY_METHODS = { cash: 'Espèces', mobile_money: 'Mobile money', bank_transfer: 'Virement bancaire', other: 'Autre' };

const KNOWN = {
  '42501': 'Accès refusé par les règles de sécurité (RLS).',
  '42703': 'Colonne introuvable : vérifie src/config/schema.js.',
  '42P01': 'Table introuvable : vérifie src/config/schema.js.',
  PGRST202: 'Fonction RPC introuvable ou paramètres incorrects : vérifie src/config/schema.js.',
  PGRST204: 'Colonne introuvable : vérifie src/config/schema.js.',
  '23505': 'Cet élément existe déjà.',
  '23514': 'Valeur refusée par la base (stock ou quantité invalide ?).',
};
export function frError(e) {
  if (!e) return null;
  const base = KNOWN[e.code];
  return base ? `${base} (${e.message})` : e.message || 'Une erreur est survenue.';
}
