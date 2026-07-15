import { supabaseClient } from './supabase-config.js';
import { mostrarMensaje } from './utils.js';

const PDF_MAX = 20 * 1024 * 1024;

function datosFormulario() {
  return {
    id: document.getElementById('campanaIdActual').value,
    nombre: document.getElementById('campanaNombre').value.trim(),
    numero: document.getElementById('campanaNumero').value.trim(),
    inicio: document.getElementById('campanaInicio').value,
    fin: document.getElementById('campanaFin').value,
    archivo: document.getElementById('campanaCatalogo').files[0],
    urlActual: document.getElementById('textoCatalogoActual').dataset.url || ''
  };
}

async function subirCatalogo(file, numero) {
  if (!file) return null;
  if (file.type !== 'application/pdf' || file.size > PDF_MAX) {
    throw new Error('El catálogo debe ser PDF y pesar menos de 20 MB');
  }
  const path = `catalogos/${numero}/catalogo.pdf`;
  const { error } = await supabaseClient.storage.from('recursos').upload(path, file, { upsert: true });
  if (error) throw error;
  return supabaseClient.storage.from('recursos').getPublicUrl(path).data.publicUrl;
}

export async function guardarCampana(activar=false) {
  const f = datosFormulario();
  if (!f.nombre || !f.numero || !f.inicio || !f.fin) return mostrarMensaje('Completa todos los campos','error');
  if (f.inicio > f.fin) return mostrarMensaje('La fecha inicial no puede superar la final','error');

  try {
    const url = (await subirCatalogo(f.archivo, f.numero)) || f.urlActual;
    let campana;
    if (f.id) {
      const { data, error } = await supabaseClient.from('campañas').update({
        nombre:f.nombre, fecha_inicio:f.inicio, fecha_fin:f.fin, url_catalogo:url
      }).eq('id',f.id).select().single();
      if (error) throw error;
      campana = data;
    } else {
      const { data, error } = await supabaseClient.from('campañas').insert({
        nombre:f.nombre, numero_campana:f.numero, fecha_inicio:f.inicio,
        fecha_fin:f.fin, url_catalogo:url, estado:'borrador', activa:false
      }).select().single();
      if (error) throw error;
      campana = data;
    }
    if (activar) {
      const { error } = await supabaseClient.rpc('activar_campana',{p_campana_id:campana.id});
      if (error) throw error;
    }
    mostrarMensaje(activar ? 'Campaña guardada y activada' : 'Campaña guardada');
    resetearFormularioCampana();
    await cargarCampanas();
  } catch (e) { mostrarMensaje(e.message,'error'); }
}

export async function cargarCampanas() {
  const tbody = document.querySelector('#tablaCampanas tbody');
  tbody.replaceChildren();
  const { data, error } = await supabaseClient.from('campañas').select('*').order('creado',{ascending:false});
  if (error) return mostrarMensaje(error.message,'error');
  for (const c of data) {
    const tr = document.createElement('tr');
    for (const value of [c.numero_campana,c.nombre,`${c.fecha_inicio} al ${c.fecha_fin}`,c.estado]) {
      const td=document.createElement('td'); td.textContent=value; tr.appendChild(td);
    }
    const actions=document.createElement('td');
    const edit=document.createElement('button'); edit.textContent='Editar'; edit.className='btn-primario btn-sm';
    edit.addEventListener('click',()=>cargarCampanaFormulario(c));
    actions.appendChild(edit);
    if (!c.activa) {
      const activate=document.createElement('button'); activate.textContent='Activar'; activate.className='btn-exito btn-sm';
      activate.addEventListener('click',async()=>{
        const {error}=await supabaseClient.rpc('activar_campana',{p_campana_id:c.id});
        if(error) mostrarMensaje(error.message,'error'); else {mostrarMensaje('Campaña activada'); cargarCampanas();}
      });
      actions.appendChild(activate);
    }
    tr.appendChild(actions); tbody.appendChild(tr);
  }
}

function cargarCampanaFormulario(c) {
  document.getElementById('campanaIdActual').value=c.id;
  document.getElementById('campanaNombre').value=c.nombre;
  document.getElementById('campanaNumero').value=c.numero_campana;
  document.getElementById('campanaNumero').disabled=true;
  document.getElementById('campanaInicio').value=c.fecha_inicio;
  document.getElementById('campanaFin').value=c.fecha_fin;
  const t=document.getElementById('textoCatalogoActual');
  t.dataset.url=c.url_catalogo||''; t.textContent=c.url_catalogo?'Catálogo actual cargado':'';
}

export function resetearFormularioCampana() {
  for (const id of ['campanaIdActual','campanaNombre','campanaNumero','campanaInicio','campanaFin']) {
    document.getElementById(id).value='';
  }
  document.getElementById('campanaNumero').disabled=false;
  document.getElementById('campanaCatalogo').value='';
  document.getElementById('textoCatalogoActual').textContent='';
  document.getElementById('textoCatalogoActual').dataset.url='';
}
