// Conexión pública opcional. Completar URL y clave pública.
const SUPABASE_URL='TU_URL_DE_SUPABASE';
const SUPABASE_KEY='TU_CLAVE_PUBLICA_DE_SUPABASE';
const client=window.supabase?.createClient(SUPABASE_URL,SUPABASE_KEY);

export async function cargarKichiDesdeSupabase(){
  if(!client) return null;
  const {data,error}=await client.rpc('obtener_campana_activa_datos');
  if(error) throw error;
  return data?.[0]||null;
}
