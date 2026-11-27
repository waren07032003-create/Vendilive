import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Vrai si les deux variables sont renseignées (sinon l'app affiche un message clair).
export const configured = Boolean(url && key && !key.startsWith('REMPLACE'));

export const supabase = createClient(url || 'http://localhost', key || 'missing-key');
