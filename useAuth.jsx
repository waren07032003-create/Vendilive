import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabase';

const Ctx = createContext({ session: null, user: null, ready: false });

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); }).catch(() => setReady(true));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return <Ctx.Provider value={{ session, user: session?.user ?? null, ready }}>{children}</Ctx.Provider>;
}
export const useAuth = () => useContext(Ctx);
