# ✅ CHECKLIST DE PRUEBAS ANTES DE PUBLICAR

Antes de publicar tu landing en Netlify, verifica que todo funciona correctamente.

**Tiempo estimado:** 20-30 minutos

---

## 1️⃣ CONFIGURACIÓN SUPABASE

- [ ] Proyecto Supabase creado
- [ ] Schema SQL ejecutado sin errores
- [ ] Usuario admin creado con `"admin": true`
- [ ] Credenciales copiadas correctamente:
  - [ ] URL de Supabase en `admin/js/supabase-config.js`
  - [ ] Clave pública en `admin/js/supabase-config.js`
  - [ ] URL de Supabase en `public/assets/js/init-landing.js`
  - [ ] Clave pública en `public/assets/js/init-landing.js`

---

## 2️⃣ LANDING PÚBLICA

### Acceso y carga
- [ ] Landing carga sin errores (abrir en navegador)
- [ ] Todos los estilos se ven correctamente
- [ ] Las imágenes estáticas aparecen
- [ ] El logo de Kichi aparece en la parte superior

### Contenido estático
- [ ] Título principal visible
- [ ] Subtítulo visible
- [ ] Iconos de beneficios (20%, cashback, envío gratis) aparecen
- [ ] Sección de pasos (1, 2, 3) visible
- [ ] Botones de redes sociales en footer

### Interactividad
- [ ] Hacer clic en un producto abre el modal
- [ ] Modal muestra:
  - [ ] Nombre del producto
  - [ ] Imagen
  - [ ] Descripción "¿Por qué lo recomendamos?"
  - [ ] Ingredientes
  - [ ] Cómo usarlo
- [ ] Botón X cierra el modal
- [ ] Hacer clic fuera del modal lo cierra

### Botones
- [ ] Botón "Ir al registro" funciona (abre Oriflame)
- [ ] Botones de Android/iPhone funcionan
- [ ] Botón "Descubrir más productos" descarga PDF

### Responsive (móvil)
- [ ] Landing se ve bien en teléfono (375px ancho)
- [ ] Texto es legible
- [ ] Botones son clickeables
- [ ] Imágenes se adaptan

---

## 3️⃣ PANEL ADMIN

### Login
- [ ] Ir a `/admin/`
- [ ] Página de login carga
- [ ] Hacer login con email y contraseña
- [ ] ✅ Acceso concedido → dashboard visible
- [ ] ❌ Credenciales incorrectas → error visible

### Navegación
- [ ] Menú lateral visible con todas las opciones:
  - [ ] Campañas
  - [ ] Catálogo maestro
  - [ ] Productos por campaña
  - [ ] Textos y enlaces
  - [ ] Visibilidad
  - [ ] Prospectos
  - [ ] Métricas

### Campañas
- [ ] Hacer clic en "Campañas"
- [ ] Tabla vacía o con campañas existentes
- [ ] Rellenar formulario:
  - [ ] Nombre: "Test Campaign"
  - [ ] Número: `TEST-001`
  - [ ] Inicio: Hoy
  - [ ] Fin: 21 días después
- [ ] Hacer clic en "Guardar"
- [ ] ✅ Mensaje de éxito
- [ ] Campaña aparece en la tabla
- [ ] Hacer clic en "Editar" → formulario se rellena
- [ ] Hacer clic en "Activar" → estado cambia a "activa"

### Productos
- [ ] Ir a "Catálogo maestro"
- [ ] Tabla vacía o con productos
- [ ] Rellenar formulario:
  - [ ] Código: `TEST-PROD-001`
  - [ ] Nombre: "Producto Test"
  - [ ] Categoría: "Físico"
  - [ ] Descripción corta: "Descripción test"
  - [ ] Descripción larga: "Descripción más larga test"
- [ ] Hacer clic en "Guardar producto"
- [ ] ✅ Mensaje de éxito
- [ ] Producto aparece en tabla
- [ ] Hacer clic en "Editar" → formulario se rellena

### Asignación de productos a campaña
- [ ] Ir a "Productos por campaña"
- [ ] Selector de campaña visible
- [ ] Seleccionar la campaña creada
- [ ] Formulario de asignación aparece
- [ ] Seleccionar producto
- [ ] Rellenar:
  - [ ] Precio actual: 10000
  - [ ] Precio anterior: 15000
  - [ ] Fecha vigencia: última fecha de campaña
  - [ ] Orden: 1
- [ ] Marcar "Destacado"
- [ ] Hacer clic en "Guardar asignación"
- [ ] ✅ Mensaje de éxito
- [ ] Producto aparece en tabla

### Textos y enlaces
- [ ] Ir a "Textos y enlaces"
- [ ] Tarjetas de textos visibles
- [ ] Editar un texto
- [ ] Hacer clic en "Guardar"
- [ ] ✅ Mensaje de éxito
- [ ] Enlaces visibles
- [ ] Editar una URL
- [ ] Hacer clic en "Guardar"
- [ ] ✅ Mensaje de éxito

### Visibilidad
- [ ] Ir a "Visibilidad"
- [ ] Tabla de secciones visible
- [ ] Marcar/desmarcar checkbox
- [ ] Cambiar orden (número)
- [ ] Hacer clic en "Guardar"
- [ ] ✅ Mensaje de éxito

### Prospectos
- [ ] Ir a "Prospectos"
- [ ] Tabla visible (puede estar vacía)
- [ ] Cambiar estado de un prospecto (si existen)
- [ ] ✅ Cambio guardado

### Métricas
- [ ] Ir a "Métricas"
- [ ] Resumen visible (puede estar vacío)
- [ ] Muestra eventos registrados

### Cerrar sesión
- [ ] Hacer clic en "Cerrar sesión"
- [ ] ✅ Redirige a login
- [ ] No puedo acceder al dashboard sin login

---

## 4️⃣ INTEGRACIÓN LANDING + ADMIN

### Datos dinámicos
- [ ] Crear campaña en admin
- [ ] Agregar producto a campaña
- [ ] Ir a landing pública
- [ ] Recargar página (Ctrl+F5)
- [ ] ✅ Nuevo producto aparece
- [ ] ✅ Precio correcto
- [ ] ✅ Imagen correcta

### Cambio de precios
- [ ] Editar precio en admin
- [ ] Ir a landing
- [ ] Recargar
- [ ] ✅ Precio actualizado

### Cambio de imágenes
- [ ] Subir nueva imagen en admin
- [ ] Ir a landing
- [ ] Recargar
- [ ] ✅ Imagen actualizada

### Catálogo PDF
- [ ] Subir PDF en admin
- [ ] Ir a landing
- [ ] Hacer clic en "Descubrir más productos"
- [ ] ✅ PDF descarga correctamente

---

## 5️⃣ ALMACENAMIENTO (Storage)

### Bucket de imágenes
- [ ] Ir a Supabase → Storage
- [ ] Bucket `imagenes` existe
- [ ] Subir imagen desde admin
- [ ] ✅ Archivo aparece en Storage
- [ ] ✅ URL pública funciona

### Bucket de recursos
- [ ] Bucket `recursos` existe
- [ ] Subir PDF desde admin
- [ ] ✅ Archivo aparece en Storage
- [ ] ✅ URL pública funciona

---

## 6️⃣ SEGURIDAD

- [ ] RLS (Row Level Security) habilitado en Supabase
- [ ] Solo admin puede editar datos
- [ ] Landing puede leer datos públicos
- [ ] No hay credenciales expuestas en el código
- [ ] Contraseña admin es fuerte

---

## 7️⃣ PERFORMANCE

- [ ] Landing carga en menos de 3 segundos
- [ ] Admin carga en menos de 2 segundos
- [ ] No hay errores en consola (F12)
- [ ] Imágenes se cargan correctamente
- [ ] PDF descarga sin problemas

---

## 8️⃣ NAVEGADORES

Probar en:
- [ ] Chrome (desktop)
- [ ] Firefox (desktop)
- [ ] Safari (si tienes Mac)
- [ ] Chrome mobile (Android)
- [ ] Safari mobile (iPhone)

---

## 9️⃣ ANTES DE PUBLICAR EN NETLIFY

- [ ] Todas las pruebas anteriores pasaron
- [ ] Credenciales de Supabase están correctas
- [ ] No hay archivos temporales o de prueba
- [ ] Carpeta `supabase/` eliminada (opcional)
- [ ] `.git/` eliminado (si existe)
- [ ] `node_modules/` no está incluido (no es necesario)

---

## 🔟 DESPUÉS DE PUBLICAR EN NETLIFY

- [ ] Landing pública accesible en URL de Netlify
- [ ] Admin accesible en `/admin/`
- [ ] Todos los tests de arriba pasan en la URL publicada
- [ ] Dominio personalizado conectado (si lo hiciste)
- [ ] ✅ Landing en vivo

---

## 🎯 RESUMEN FINAL

Si todas las casillas están marcadas ✅, tu landing está lista para:
- ✅ Recibir tráfico
- ✅ Cambiar campañas cada 21 días
- ✅ Gestionar productos y precios
- ✅ Registrar métricas
- ✅ Escalar tu negocio

---

## ⚠️ PROBLEMAS COMUNES

| Problema | Solución |
|----------|----------|
| Landing muestra datos viejos | Recargar con Ctrl+F5 |
| Admin no carga | Verificar credenciales en `supabase-config.js` |
| No puedo hacer login | Verificar que el usuario tenga `"admin": true` |
| Imágenes no aparecen | Verificar que el bucket `imagenes` exista y esté público |
| PDF no descarga | Verificar que el bucket `recursos` exista y esté público |
| Error 404 en admin | Verificar que `/admin/` esté en la raíz del proyecto |

---

**¡Si todo está ✅, tu landing está lista para publicar! 🚀**
