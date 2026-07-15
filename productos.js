import { supabaseClient } from './supabase-config.js';
import { mostrarMensaje } from './utils.js';

const IMG_MAX=5*1024*1024;

export async function cargarProductos() {
  const tbody=document.querySelector('#tablaProductos tbody'); tbody.replaceChildren();
  const {data,error}=await supabaseClient.from('productos').select('*').order('codigo');
  if(error) return mostrarMensaje(error.message,'error');
  data.forEach(p=>{
    const tr=document.createElement('tr');
    [p.codigo||'',p.nombre,p.categoria,p.activo?'Activo':'Inactivo'].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});
    const td=document.createElement('td');
    const b=document.createElement('button');b.textContent='Editar';b.className='btn-primario btn-sm';b.addEventListener('click',()=>cargarProductoFormulario(p));
    td.appendChild(b);tr.appendChild(td);tbody.appendChild(tr);
  });
}

export async function guardarProducto() {
  const id=document.getElementById('prodId').value;
  const datos={
    codigo:document.getElementById('prodCodigo').value.trim(),
    nombre:document.getElementById('prodNombre').value.trim(),
    categoria:document.getElementById('prodCategoria').value,
    descripcion_corta:document.getElementById('prodDescCorta').value.trim(),
    descripcion_larga:document.getElementById('prodDescLarga').value.trim(),
    url_destino:document.getElementById('prodUrlDest').value.trim(),
    texto_boton:document.getElementById('prodTextoBtn').value.trim()||'Ver más',
    autor:document.getElementById('prodAutor').value.trim()||null,
    aviso_afiliado:document.getElementById('prodAvisoAfiliado').value.trim()||null,
    activo:document.getElementById('prodActivo').checked
  };
  if(!datos.codigo||!datos.nombre||!datos.categoria) return mostrarMensaje('Código, nombre y categoría son obligatorios','error');
  const q=id?supabaseClient.from('productos').update(datos).eq('id',id):supabaseClient.from('productos').insert(datos);
  const {error}=await q; if(error) return mostrarMensaje(error.message,'error');
  mostrarMensaje('Producto guardado'); resetearProducto(); cargarProductos(); cargarSelectorProductos();
}

function cargarProductoFormulario(p) {
  document.getElementById('prodId').value=p.id;
  document.getElementById('prodCodigo').value=p.codigo||'';
  document.getElementById('prodNombre').value=p.nombre||'';
  document.getElementById('prodCategoria').value=p.categoria||'';
  document.getElementById('prodDescCorta').value=p.descripcion_corta||'';
  document.getElementById('prodDescLarga').value=p.descripcion_larga||'';
  document.getElementById('prodUrlDest').value=p.url_destino||'';
  document.getElementById('prodTextoBtn').value=p.texto_boton||'';
  document.getElementById('prodAutor').value=p.autor||'';
  document.getElementById('prodAvisoAfiliado').value=p.aviso_afiliado||'';
  document.getElementById('prodActivo').checked=p.activo;
}

export function resetearProducto() {
  ['prodId','prodCodigo','prodNombre','prodDescCorta','prodDescLarga','prodUrlDest','prodTextoBtn','prodAutor','prodAvisoAfiliado'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('prodCategoria').value=''; document.getElementById('prodActivo').checked=true;
}

export async function cargarSelectorProductos() {
  const sel=document.getElementById('asignacionProducto'); sel.replaceChildren();
  const empty=document.createElement('option');empty.value='';empty.textContent='Selecciona producto';sel.appendChild(empty);
  const {data}=await supabaseClient.from('productos').select('id,codigo,nombre').eq('activo',true).order('codigo');
  (data||[]).forEach(p=>{const o=document.createElement('option');o.value=p.id;o.textContent=`${p.codigo} - ${p.nombre}`;o.dataset.codigo=p.codigo;sel.appendChild(o);});
}

async function subirImagen(file,codigo) {
  if(!file) return null;
  if(!['image/jpeg','image/png','image/webp','image/svg+xml'].includes(file.type)||file.size>IMG_MAX) throw new Error('Imagen inválida o superior a 5 MB');
  const ext={ 'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/svg+xml':'svg'}[file.type];
  const path=`productos/${codigo}/${Date.now()}.${ext}`;
  const {error}=await supabaseClient.storage.from('imagenes').upload(path,file,{upsert:false});
  if(error) throw error;
  return supabaseClient.storage.from('imagenes').getPublicUrl(path).data.publicUrl;
}

export async function cargarAsignaciones(campanaId) {
  const tbody=document.querySelector('#tablaCampanaProductos tbody');tbody.replaceChildren();
  if(!campanaId) return;
  const {data,error}=await supabaseClient.from('campana_productos').select('*,productos(codigo,nombre)').eq('campana_id',campanaId).order('orden');
  if(error) return mostrarMensaje(error.message,'error');
  const {data:envios}=await supabaseClient.from('envio_gratis').select('campana_producto_id').eq('campana_id',campanaId).eq('activo',true);
  const envioSet=new Set((envios||[]).map(e=>String(e.campana_producto_id)));
  data.forEach(cp=>{
    const tr=document.createElement('tr');
    [cp.productos?.codigo||'',cp.nombre_personalizado||cp.productos?.nombre||'',`$${Number(cp.precio_actual).toLocaleString('es-CL')}`,cp.destacado?'Sí':'No',envioSet.has(String(cp.id))?'Sí':'No'].forEach(v=>{const td=document.createElement('td');td.textContent=v;tr.appendChild(td);});
    const td=document.createElement('td');
    const edit=document.createElement('button');edit.textContent='Editar';edit.className='btn-primario btn-sm';edit.addEventListener('click',()=>cargarAsignacionFormulario(cp,envioSet.has(String(cp.id))));
    td.appendChild(edit);tr.appendChild(td);tbody.appendChild(tr);
  });
}

function cargarAsignacionFormulario(cp,envio) {
  document.getElementById('asignacionId').value=cp.id;
  document.getElementById('asignacionProducto').value=cp.producto_id;
  document.getElementById('asignacionNombre').value=cp.nombre_personalizado||'';
  document.getElementById('asignacionDescCorta').value=cp.descripcion_corta_campana||'';
  document.getElementById('asignacionDescLarga').value=cp.descripcion_larga_campana||'';
  document.getElementById('asignacionPrecioActual').value=cp.precio_actual||'';
  document.getElementById('asignacionPrecioAnterior').value=cp.precio_anterior||'';
  document.getElementById('asignacionFechaVigencia').value=cp.fecha_vigencia||'';
  document.getElementById('asignacionOrden').value=cp.orden||100;
  document.getElementById('asignacionDestacado').checked=cp.destacado;
  document.getElementById('asignacionActivo').checked=cp.activo;
  document.getElementById('asignacionEnvioGratis').checked=envio;
  document.getElementById('asignacionImagenActual').value=cp.url_imagen||'';
}

export async function guardarAsignacion() {
  const campanaId=document.getElementById('selectorCampanaAsignacion').value;
  const id=document.getElementById('asignacionId').value;
  const productoId=document.getElementById('asignacionProducto').value;
  if(!campanaId||!productoId) return mostrarMensaje('Selecciona campaña y producto','error');
  try {
    const option=document.querySelector(`#asignacionProducto option[value="${productoId}"]`);
    const file=document.getElementById('asignacionImagen').files[0];
    const url=(await subirImagen(file,option.dataset.codigo))||document.getElementById('asignacionImagenActual').value||null;
    const datos={
      campana_id:Number(campanaId),producto_id:Number(productoId),
      nombre_personalizado:document.getElementById('asignacionNombre').value.trim()||null,
      descripcion_corta_campana:document.getElementById('asignacionDescCorta').value.trim()||null,
      descripcion_larga_campana:document.getElementById('asignacionDescLarga').value.trim()||null,
      precio_actual:Number(document.getElementById('asignacionPrecioActual').value),
      precio_anterior:Number(document.getElementById('asignacionPrecioAnterior').value)||null,
      fecha_vigencia:document.getElementById('asignacionFechaVigencia').value||null,
      url_imagen:url,destacado:document.getElementById('asignacionDestacado').checked,
      activo:document.getElementById('asignacionActivo').checked,
      orden:Number(document.getElementById('asignacionOrden').value)||100
    };
    let cpId=id;
    if(id){const {error}=await supabaseClient.from('campana_productos').update(datos).eq('id',id);if(error)throw error;}
    else{const {data,error}=await supabaseClient.from('campana_productos').insert(datos).select('id').single();if(error)throw error;cpId=data.id;}
    const wants=document.getElementById('asignacionEnvioGratis').checked;
    const {data:existing}=await supabaseClient.from('envio_gratis').select('id,activo').eq('campana_producto_id',cpId).maybeSingle();
    if(wants&&!existing){const {error}=await supabaseClient.from('envio_gratis').insert({campana_id:Number(campanaId),campana_producto_id:Number(cpId),activo:true});if(error)throw error;}
    if(wants&&existing&&!existing.activo){const {error}=await supabaseClient.from('envio_gratis').update({activo:true}).eq('id',existing.id);if(error)throw error;}
    if(!wants&&existing?.activo){const {error}=await supabaseClient.from('envio_gratis').update({activo:false}).eq('id',existing.id);if(error)throw error;}
    mostrarMensaje('Asignación guardada'); resetearAsignacion(); cargarAsignaciones(campanaId);
  } catch(e){mostrarMensaje(e.message,'error');}
}

export function resetearAsignacion(){
  ['asignacionId','asignacionNombre','asignacionDescCorta','asignacionDescLarga','asignacionPrecioActual','asignacionPrecioAnterior','asignacionFechaVigencia','asignacionImagenActual'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('asignacionProducto').value='';document.getElementById('asignacionOrden').value=100;
  document.getElementById('asignacionDestacado').checked=false;document.getElementById('asignacionActivo').checked=true;
  document.getElementById('asignacionEnvioGratis').checked=false;document.getElementById('asignacionImagen').value='';
}
