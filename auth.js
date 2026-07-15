import { supabaseClient } from './supabase-config.js';

export async function verificarSesion() {
  const { data: { user }, error } = await supabaseClient.auth.getUser();
  if (error || !user || user.app_metadata?.admin !== true) {
    if (user) await supabaseClient.auth.signOut();
    return null;
  }
  return user;
}

export async function iniciarSesion(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function cerrarSesion() {
  await supabaseClient.auth.signOut();
  location.href = 'index.html';
}
