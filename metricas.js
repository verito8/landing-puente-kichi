import { supabaseClient } from './supabase-config.js';
import { mostrarMensaje } from './utils.js';

export async function cargarMetricas(){
  const {data,error}=await supabaseClient.from('metricas').select('tipo_evento,referencia,fecha').order('fecha',{ascending:false}).limit(2000);
  if(error)return mostrarMensaje(error.message,'error');
  const counts={};(data||[]).forEach(x=>{counts[x.tipo_evento]=(counts[x.tipo_evento]||0)+1;});
  const cont=document.getElementById('resumenMetricas');cont.replaceChildren();
  Object.entries(counts).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>{const d=document.createElement('div');d.className='mini-card';d.textContent=`${k}: ${v}`;cont.appendChild(d);});
}
