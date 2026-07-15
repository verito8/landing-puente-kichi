import { supabaseClient } from './supabase-config.js';
import { mostrarMensaje } from './utils.js';

export async function cargarTextosEnlaces() {
  await Promise.all([cargarTextos(), cargarEnlaces()]);
}

async function cargarTextos() {
  const cont=document.getElementById('listaTextos');cont.replaceChildren();
  const {data,error}=await supabaseClient.from('config_textos').select('*').order('seccion').order('clave');
  if(error) return mostrarMensaje(error.message,'error');
  data.forEach(t=>{
    const card=document.createElement('div');card.className='mini-card';
    const h=document.createElement('strong');h.textContent=`${t.seccion} · ${t.clave}`;
    const ta=document.createElement('textarea');ta.value=t.contenido;ta.rows=3;
    const b=document.createElement('button');b.textContent='Guardar';b.className='btn-primario btn-sm';
    b.addEventListener('click',async()=>{const {error}=await supabaseClient.from('config_textos').update({contenido:ta.value}).eq('id',t.id);if(error)mostrarMensaje(error.message,'error');else mostrarMensaje('Texto guardado');});
    card.append(h,ta,b);cont.appendChild(card);
  });
}

async function cargarEnlaces() {
  const cont=document.getElementById('listaEnlaces');cont.replaceChildren();
  const {data,error}=await supabaseClient.from('enlaces').select('*').order('clave');
  if(error) return mostrarMensaje(error.message,'error');
  data.forEach(e=>{
    const row=document.createElement('div');row.className='fila';
    const clave=document.createElement('div');clave.className='campo';clave.textContent=e.clave;
    const etiqueta=document.createElement('input');etiqueta.value=e.etiqueta;
    const url=document.createElement('input');url.value=e.url;
    const b=document.createElement('button');b.textContent='Guardar';b.className='btn-primario btn-sm';
    b.addEventListener('click',async()=>{
      if(e.clave!=='correo_contacto' && url.value && url.value!=='#'){try{new URL(url.value);}catch{return mostrarMensaje('URL inválida','error');}}
      const {error}=await supabaseClient.from('enlaces').update({etiqueta:etiqueta.value,url:url.value}).eq('id',e.id);
      if(error)mostrarMensaje(error.message,'error');else mostrarMensaje('Enlace guardado');
    });
    row.append(clave,etiqueta,url,b);cont.appendChild(row);
  });
}
