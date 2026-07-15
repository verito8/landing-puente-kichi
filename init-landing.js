// ============================================================================
// KICHI - INICIALIZADOR DE LANDING DINÁMICO
// Carga datos de Supabase y conecta la landing con la campaña activa
// ============================================================================

const SUPABASE_URL = 'TU_URL_DE_SUPABASE';
const SUPABASE_KEY = 'TU_CLAVE_PUBLICA_DE_SUPABASE';

let client = null;
let campanaDatos = null;

// Inicializar cliente de Supabase
function inicializarSupabase() {
  if (!window.supabase) {
    console.warn('Supabase no cargado. Landing funcionará con datos estáticos.');
    return false;
  }
  
  if (!SUPABASE_URL || SUPABASE_URL.includes('TU_')) {
    console.warn('Supabase no configurado. Landing funcionará con datos estáticos.');
    return false;
  }
  
  try {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    return true;
  } catch (e) {
    console.error('Error inicializando Supabase:', e);
    return false;
  }
}

// Cargar datos de la campaña activa
async function cargarCampanaActiva() {
  if (!client) return null;
  
  try {
    const { data, error } = await client.rpc('obtener_campana_activa_datos');
    if (error) throw error;
    
    if (!data || data.length === 0) {
      console.warn('No hay campaña activa');
      return null;
    }
    
    campanaDatos = data[0];
    console.log('Campaña cargada:', campanaDatos);
    return campanaDatos;
  } catch (e) {
    console.error('Error cargando campaña:', e);
    return null;
  }
}

// Reemplazar productos en la grid
function actualizarProductos() {
  if (!campanaDatos || !campanaDatos.productos_destacados) return;
  
  const grid = document.querySelector('.grid');
  if (!grid) return;
  
  const productos = campanaDatos.productos_destacados || [];
  const tarjetasExistentes = grid.querySelectorAll('.product-card');
  
  // Actualizar tarjetas existentes con datos dinámicos
  productos.forEach((prod, idx) => {
    if (idx >= tarjetasExistentes.length - 1) return; // Dejar la última (catálogo)
    
    const tarjeta = tarjetasExistentes[idx];
    const codigo = prod.codigo || `prod_${idx}`;
    
    // Actualizar atributo data-modal para que coincida con el código
    tarjeta.dataset.modal = codigo;
    
    // Actualizar imagen
    const img = tarjeta.querySelector('.card-img img');
    if (img && prod.url_imagen) {
      img.src = prod.url_imagen;
      img.alt = prod.nombre;
    }
    
    // Actualizar nombre
    const h3 = tarjeta.querySelector('.card h3');
    if (h3) h3.textContent = prod.nombre;
    
    // Actualizar especificación
    const spec = tarjeta.querySelector('.spec');
    if (spec) spec.textContent = prod.descripcion_corta || '';
    
    // Actualizar precio
    const priceDiv = tarjeta.querySelector('.price');
    if (priceDiv) {
      const now = priceDiv.querySelector('.now');
      const old = priceDiv.querySelector('.old');
      
      if (now) now.textContent = `$${Number(prod.precio_actual).toLocaleString('es-CL')}`;
      if (old && prod.precio_anterior) {
        old.textContent = `$${Number(prod.precio_anterior).toLocaleString('es-CL')}`;
      }
    }
    
    // Actualizar fecha de vigencia
    const valid = tarjeta.querySelector('.valid');
    if (valid && prod.fecha_vigencia) {
      const fecha = new Date(prod.fecha_vigencia);
      valid.textContent = `Promoción vigente hasta el ${fecha.toLocaleDateString('es-CL')}`;
    }
    
    // Guardar datos en el objeto global para el modal
    window.productosData = window.productosData || {};
    window.productosData[codigo] = {
      title: prod.nombre,
      img: prod.url_imagen,
      why: prod.descripcion_larga || prod.descripcion_corta,
      ing: prod.descripcion_corta || '',
      use: 'Ver detalles en la App'
    };
  });
}

// Actualizar productos de envío gratis
function actualizarEnvioGratis() {
  if (!campanaDatos || !campanaDatos.productos_envio_gratis) return;
  
  const shipProducts = document.querySelector('.ship-products');
  if (!shipProducts) return;
  
  const productos = campanaDatos.productos_envio_gratis || [];
  const imagenes = shipProducts.querySelectorAll('img');
  
  productos.forEach((prod, idx) => {
    if (idx < imagenes.length && prod.url_imagen) {
      imagenes[idx].src = prod.url_imagen;
      imagenes[idx].alt = prod.nombre;
    }
  });
}

// Actualizar URL del catálogo
function actualizarCatalogo() {
  if (!campanaDatos || !campanaDatos.campana_catalogo_url) return;
  
  const btnCatalogo = document.querySelector('.more-card .primary-btn');
  if (btnCatalogo) {
    btnCatalogo.href = campanaDatos.campana_catalogo_url;
  }
}

// Conectar modales dinámicos
function conectarModales() {
  const modal = document.getElementById('productModal');
  if (!modal) return;
  
  const modalTitle = document.getElementById('modalTitle');
  const modalImg = document.getElementById('modalImg');
  const modalWhy = document.getElementById('modalWhy');
  const modalIng = document.getElementById('modalIng');
  const modalUse = document.getElementById('modalUse');
  
  if (!modalTitle) return;
  
  // Función para abrir producto
  function openProduct(id) {
    // Primero intentar datos dinámicos
    let prod = window.productosData?.[id];
    
    // Si no existe, intentar datos estáticos (fallback)
    if (!prod && window.products) {
      prod = window.products[id];
    }
    
    if (!prod) return;
    
    modalTitle.textContent = prod.title;
    if (modalImg) {
      modalImg.src = prod.img;
      modalImg.alt = prod.title;
    }
    if (modalWhy) modalWhy.textContent = prod.why;
    if (modalIng) modalIng.textContent = prod.ing;
    if (modalUse) modalUse.textContent = prod.use;
    
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }
  
  // Reemplazar listeners de tarjetas
  document.querySelectorAll('.product-card').forEach(card => {
    // Remover listeners antiguos
    const newCard = card.cloneNode(true);
    card.parentNode.replaceChild(newCard, card);
    
    // Agregar nuevo listener
    newCard.addEventListener('click', () => openProduct(newCard.dataset.modal));
    newCard.addEventListener('keydown', e => {
      if (e.key === 'Enter') openProduct(newCard.dataset.modal);
    });
  });
  
  // Cerrar modal
  const closeBtn = document.getElementById('modalClose');
  if (closeBtn) {
    closeBtn.onclick = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };
  }
  
  modal.addEventListener('click', e => {
    if (e.target === modal && closeBtn) closeBtn.click();
  });
}

// Registrar evento de visita
async function registrarVisita() {
  if (!client) return;
  
  try {
    await client.from('metricas').insert({
      tipo_evento: 'visita_landing',
      pagina: '/',
      session_id_anonimo: generarSessionId()
    });
  } catch (e) {
    console.error('Error registrando visita:', e);
  }
}

// Generar ID de sesión anónima
function generarSessionId() {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Inicializar todo
async function inicializar() {
  console.log('Inicializando Kichi Landing...');
  
  // Esperar a que Supabase esté disponible
  let intentos = 0;
  while (!window.supabase && intentos < 10) {
    await new Promise(r => setTimeout(r, 100));
    intentos++;
  }
  
  // Inicializar Supabase
  const supabaseOk = inicializarSupabase();
  
  if (supabaseOk) {
    // Cargar datos dinámicos
    const campana = await cargarCampanaActiva();
    
    if (campana) {
      // Actualizar landing con datos dinámicos
      actualizarProductos();
      actualizarEnvioGratis();
      actualizarCatalogo();
      conectarModales();
      
      // Registrar visita
      registrarVisita();
      
      console.log('Landing actualizada con datos dinámicos');
    } else {
      console.log('Usando datos estáticos');
    }
  } else {
    console.log('Usando datos estáticos');
  }
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializar);
} else {
  inicializar();
}
