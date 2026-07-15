import { verificarSesion, cerrarSesion } from './auth.js';
import { cargarCampanas, guardarCampana, resetearFormularioCampana } from './campañas.js';
import { cargarProductos, guardarProducto, resetearProducto, cargarSelectorProductos, cargarAsignaciones, guardarAsignacion, resetearAsignacion } from './productos.js';
import { cargarTextosEnlaces } from './textos-enlaces.js';
import { cargarSecciones } from './secciones.js';
import { cargarProspectos } from './prospectos.js';
import { cargarMetricas } from './metricas.js';
import { supabaseClient } from './supabase-config.js';

async function cargarSelectorCampanas(){
  const sel=document.getElementById('selectorCampanaAsignacion');sel.replaceChildren();
  const o=document.createElement('option');o.value='';o.textContent='Selecciona campaña';sel.appendChild(o);
  const {data}=await supabaseClient.from('campañas').select('id,numero_campana,nombre').order('creado',{ascending:false});
  (data||[]).forEach(c=>{const op=document.createElement('option');op.value=c.id;op.textContent=`${c.numero_campana} - ${c.nombre}`;sel.appendChild(op);});
}

async function init(){
  if(!await verificarSesion()){location.href='index.html';return;}
  document.getElementById('btnCerrarSesion').addEventListener('click',cerrarSesion);
  document.getElementById('btnGuardarBorrador').addEventListener('click',()=>guardarCampana(false));
  document.getElementById('btnGuardarActivar').addEventListener('click',()=>guardarCampana(true));
  document.getElementById('btnCancelarEdicion').addEventListener('click',resetearFormularioCampana);
  document.getElementById('btnGuardarProducto').addEventListener('click',guardarProducto);
  document.getElementById('btnCancelarProducto').addEventListener('click',resetearProducto);
  document.getElementById('btnGuardarAsignacion').addEventListener('click',guardarAsignacion);
  document.getElementById('btnCancelarAsignacion').addEventListener('click',resetearAsignacion);
  document.getElementById('selectorCampanaAsignacion').addEventListener('change',e=>{document.getElementById('formAsignacion').style.display=e.target.value?'block':'none';cargarAsignaciones(e.target.value);});
  document.querySelectorAll('.menu a').forEach(a=>a.addEventListener('click',async()=>{
    document.querySelectorAll('.menu a').forEach(x=>x.classList.remove('activo'));a.classList.add('activo');
    document.querySelectorAll('.seccion').forEach(x=>x.classList.remove('activa'));
    document.getElementById(a.dataset.seccion).classList.add('activa');
    const map={campañas:cargarCampanas,productos:cargarProductos,'productos-campana':async()=>{await cargarSelectorCampanas();await cargarSelectorProductos();},contenido:cargarTextosEnlaces,secciones:cargarSecciones,prospectos:cargarProspectos,metricas:cargarMetricas};
    await map[a.dataset.seccion]?.();
  }));
  await cargarCampanas();
  await cargarProductos();
  await cargarSelectorCampanas();
  await cargarSelectorProductos();
}
window.addEventListener('DOMContentLoaded',init);
