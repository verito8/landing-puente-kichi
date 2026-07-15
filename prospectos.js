import { supabaseClient } from './supabase-config.js';
import { mostrarMensaje } from './utils.js';

export async function cargarProspectos(){
  const tbody=document.querySelector('#tablaProspectos tbody');tbody.replaceChildren();
  const {data,error}=await supabaseClient.from('prospectos').select('*').order('creado',{ascending:false});
  if(error)return mostrarMensaje(error.message,'error');
  data.forEach(p=>{
    const tr=document.createElement('tr');
    [p.nombre,p.correo||'',p.whatsapp||'',p.estado,p.creado].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});
    const td=document.createElement('td');const sel=document.createElement('select');
    ['nuevo','contactado','cerrado','archivado'].forEach(x=>{const o=document.createElement('option');o.value=x;o.textContent=x;o.selected=x===p.estado;sel.appendChild(o);});
    sel.addEventListener('change',async()=>{const {error}=await supabaseClient.from('prospectos').update({estado:sel.value}).eq('id',p.id);if(error)mostrarMensaje(error.message,'error');});
    td.appendChild(sel);tr.appendChild(td);tbody.appendChild(tr);
  });
}
