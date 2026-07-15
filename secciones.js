import { supabaseClient } from './supabase-config.js';
import { mostrarMensaje } from './utils.js';

export async function cargarSecciones() {
  const tbody=document.querySelector('#tablaSecciones tbody');tbody.replaceChildren();
  const {data,error}=await supabaseClient.from('secciones').select('*').order('orden');
  if(error) return mostrarMensaje(error.message,'error');
  data.forEach(s=>{
    const tr=document.createElement('tr');
    const n=document.createElement('td');n.textContent=s.nombre;
    const v=document.createElement('td');
    const cb=document.createElement('input');cb.type='checkbox';cb.checked=s.visible;
    const o=document.createElement('td');
    const input=document.createElement('input');input.type='number';input.value=s.orden;input.style.width='90px';
    const a=document.createElement('td');
    const b=document.createElement('button');b.textContent='Guardar';b.className='btn-primario btn-sm';
    b.addEventListener('click',async()=>{
      const {error}=await supabaseClient.from('secciones').update({visible:cb.checked,orden:Number(input.value)||100}).eq('id',s.id);
      if(error)mostrarMensaje(error.message,'error');else{mostrarMensaje('Sección actualizada');cargarSecciones();}
    });
    v.appendChild(cb);o.appendChild(input);a.appendChild(b);tr.append(n,v,o,a);tbody.appendChild(tr);
  });
}
