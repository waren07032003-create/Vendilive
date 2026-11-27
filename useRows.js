import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { frError } from '../utils/format';

// Charge les lignes d'une table (la RLS Supabase filtre déjà selon le vendeur connecté).
export function useRows(table, { select = '*', order, ascending = false } = {}) {
  const [state, setState] = useState({ data: [], loading: true, error: null });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    let q = supabase.from(table).select(select);
    if (order) q = q.order(order, { ascending });
    const { data, error } = await q;
    setState({ data: data || [], loading: false, error: frError(error) });
  }, [table, select, order, ascending]);

  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}
