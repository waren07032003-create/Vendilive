// ⚠️ À VÉRIFIER AVANT LE DÉPLOIEMENT
// Les noms de colonnes ci-dessous sont SUPPOSÉS : ils n'ont pas pu être lus depuis ta base.
// Compare-les avec ton schéma Supabase (voir README, section 3) et corrige ici uniquement.
// Si une colonne est fausse, l'app affiche l'erreur "Colonne introuvable".

export const T = {
  profiles: 'profiles', products: 'products', lives: 'live_sessions', customers: 'customers',
  orders: 'orders', items: 'order_items', payments: 'payments', deliveries: 'deliveries',
};

// Colonne "propriétaire" ajoutée à chaque création. Mets null si ta base la remplit par défaut (auth.uid()).
export const OWNER = 'user_id';

export const C = {
  products: { name: 'name', description: 'description', reference: 'sku', price: 'price', stock: 'stock', image: 'image_url', active: 'is_active' },
  lives: { title: 'title', status: 'status', started: 'started_at', ended: 'ended_at', liveValue: 'live', endedValue: 'ended' },
  orders: { status: 'status', total: 'total_amount', customer: 'customer_name', phone: 'customer_phone', live: 'live_session_id', customerId: 'customer_id', created: 'created_at' },
  items: { order: 'order_id', product: 'product_id', qty: 'quantity' },
  customers: { name: 'full_name', phone: 'phone', email: 'email', address: 'address', city: 'city', country: 'country' },
  payments: { order: 'order_id', amount: 'amount', method: 'method', status: 'status', reference: 'reference', paidAt: 'paid_at' },
  deliveries: { order: 'order_id', name: 'recipient_name', phone: 'recipient_phone', address: 'address', city: 'city', country: 'country', status: 'status', tracking: 'tracking_reference', notes: 'notes' },
  profiles: { name: 'full_name', shop: 'shop_name', phone: 'phone' },
};

// Fonction RPC de création de commande : format supposé de p_items = [{ product_id, quantity }]
export const RPC = { name: 'create_manual_order', itemKeys: { product: 'product_id', qty: 'quantity' } };

export const LOW_STOCK = 5;
export const DELIVERY_STATUS = { pending: 'En attente', preparing: 'En préparation', shipped: 'Expédiée', delivered: 'Livrée', failed: 'Échec' };
