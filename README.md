# VendiLive

Application React + Vite + Supabase pour les vendeurs TikTok Live (FCFA). Saisie manuelle des commandes : aucune lecture automatique des commentaires TikTok n'est connectée.

## 1. Importer dans Vercel
1. Dépose ce dossier sur GitHub (Vercel importe un dépôt Git, pas directement un ZIP).
2. Sur vercel.com : **Add New > Project**, choisis le dépôt. Vercel détecte Vite (build `npm run build`, sortie `dist`).

## 2. Variables d'environnement
Dans Vercel : **Settings > Environment Variables**, ajoute :
- `VITE_SUPABASE_URL` : `https://pnmmuzxcehviqfrdedki.supabase.co`
- `VITE_SUPABASE_ANON_KEY` : ta clé **anon** (publique) depuis Supabase > Project Settings > API.

N'utilise jamais la clé `service_role`. Puis lance le déploiement (**Deploy**).

## 3. À vérifier avant de déployer : le schéma
Les noms de colonnes et le format de `p_items` sont **supposés** et regroupés dans `src/config/schema.js`. Compare avec ta base (Supabase > SQL Editor) :

```sql
select table_name, column_name, data_type
from information_schema.columns
where table_schema = 'public'
  and table_name in ('profiles','products','live_sessions','customers','orders','order_items','payments','deliveries')
order by table_name, ordinal_position;

select pg_get_functiondef(oid) from pg_proc where proname = 'create_manual_order';
```
Corrige `schema.js` si besoin. Un nom incorrect affiche « Colonne introuvable » dans l'app.

## 4. Vérifier la connexion à Supabase
Ouvre l'app, crée un compte puis connecte-toi. Ajoute un produit : s'il apparaît après rechargement, et dans Supabase > Table Editor > products, la connexion fonctionne.

## En local
`cp .env.example .env`, remplis la clé, puis `npm install && npm run dev`.
