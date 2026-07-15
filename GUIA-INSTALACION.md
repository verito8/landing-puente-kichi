# 🎨 KICHI - GUÍA DE INSTALACIÓN Y CONFIGURACIÓN

## Resumen Ejecutivo

Este proyecto es una **landing page administrable** con:
- ✅ Landing visual pública (HTML + CSS estático)
- ✅ Panel admin (`/admin`) para gestionar campañas, productos, textos
- ✅ Base de datos Supabase (backend dinámico)
- ✅ Cambios de campaña cada 21 días sin tocar código

**Tiempo total de instalación:** 30-45 minutos

---

## PASO 1: Crear Proyecto en Supabase

1. Ir a [https://supabase.com](https://supabase.com)
2. Crear una cuenta (si no tienes)
3. Crear un nuevo proyecto:
   - **Nombre:** `kichi-landing`
   - **Región:** Selecciona la más cercana a tu ubicación
   - **Contraseña:** Guárdala en un lugar seguro
4. Esperar a que el proyecto se cree (2-3 minutos)

---

## PASO 2: Ejecutar el Schema SQL

1. En Supabase, ir a **SQL Editor** (lado izquierdo)
2. Hacer clic en **New Query**
3. Copiar TODO el contenido de `supabase/schema.sql`
4. Pegarlo en el editor
5. Hacer clic en **Run** (botón azul)
6. ✅ Verás un mensaje de éxito

**Esto crea:**
- Tablas: campañas, productos, campana_productos, envio_gratis, config_textos, enlaces, secciones, metricas, prospectos
- Función pública: `obtener_campana_activa_datos()` (esto es lo que la landing consulta)
- Buckets de almacenamiento: `imagenes` y `recursos`

---

## PASO 3: Crear Usuario Administrador

1. En Supabase, ir a **Authentication** → **Users**
2. Hacer clic en **Add user**
3. Rellenar:
   - **Email:** tu correo (ej: tu@email.com)
   - **Password:** contraseña fuerte (ej: Kichi2024!Segura)
4. Hacer clic en **Create user**
5. Buscar el usuario creado y hacer clic en él
6. Bajar hasta **User metadata** y hacer clic en **Edit**
7. En el campo `app_metadata`, pegar exactamente esto:
   ```json
   {
     "admin": true
   }
   ```
8. Hacer clic en **Save**

✅ Ahora tienes un usuario admin

---

## PASO 4: Obtener Credenciales de Supabase

1. En Supabase, ir a **Settings** → **API**
2. Copiar:
   - **Project URL** (ej: `https://abc123.supabase.co`)
   - **anon public** (la clave pública, ej: `eyJhbGc...`)

Guardar estas dos en un documento temporal.

---

## PASO 5: Configurar el Proyecto Localmente

### 5a. Actualizar configuración del admin

1. Abrir `admin/js/supabase-config.js`
2. Reemplazar:
   ```javascript
   const SUPABASE_URL = 'TU_URL_DE_SUPABASE';
   const SUPABASE_KEY = 'TU_CLAVE_PUBLICA_DE_SUPABASE';
   ```
   Con tus credenciales de Supabase:
   ```javascript
   const SUPABASE_URL = 'https://abc123.supabase.co';
   const SUPABASE_KEY = 'eyJhbGc...';
   ```
3. Guardar

### 5b. Actualizar configuración de la landing

1. Abrir `public/assets/js/init-landing.js`
2. Buscar las líneas 8-9:
   ```javascript
   const SUPABASE_URL = 'TU_URL_DE_SUPABASE';
   const SUPABASE_KEY = 'TU_CLAVE_PUBLICA_DE_SUPABASE';
   ```
3. Reemplazar con tus credenciales (iguales que el paso anterior)
4. Guardar

---

## PASO 6: Publicar en Netlify

### 6a. Preparar el proyecto

1. Crear una carpeta vacía en tu computadora (ej: `kichi-netlify`)
2. Copiar TODO el contenido del proyecto aquí
3. Eliminar estas carpetas (no son necesarias):
   - `supabase/` (ya ejecutamos el SQL)
   - `.git/` (si existe)

### 6b. Conectar con Netlify

1. Ir a [https://netlify.com](https://netlify.com)
2. Hacer clic en **Sign up** (si no tienes cuenta)
3. Hacer clic en **Deploy manually** o **New site**
4. Arrastrar la carpeta `kichi-netlify` aquí
5. Esperar a que se publique (1-2 minutos)
6. ✅ Verás una URL como `https://random-name-123.netlify.app`

### 6c. Conectar tu dominio personalizado

1. En Netlify, ir a **Site settings** → **Domain management**
2. Hacer clic en **Add domain**
3. Escribir tu dominio (ej: `kichi.com`)
4. Seguir las instrucciones para actualizar tu DNS
5. ✅ En 24-48 horas, tu landing estará en `https://kichi.com`

---

## PASO 7: Probar el Admin

1. Ir a `https://tu-dominio.com/admin/` (o `https://random-name-123.netlify.app/admin/`)
2. Hacer login con:
   - **Email:** el que creaste en Supabase
   - **Password:** la contraseña que pusiste
3. ✅ Deberías ver el panel admin

---

## PASO 8: Crear tu Primera Campaña

### En el Admin:

1. Ir a **Campañas**
2. Rellenar:
   - **Nombre:** "Campaña Julio 2026"
   - **Número:** "JULIO-2026" (sin espacios)
   - **Inicio:** 2026-07-13
   - **Fin:** 2026-08-03 (21 días después)
   - **Catálogo PDF:** Sube tu PDF (máx. 20 MB)
3. Hacer clic en **Guardar y activar**

### Agregar productos:

1. Ir a **Catálogo maestro**
2. Hacer clic en **Guardar producto** y rellenar:
   - **Código:** `power-drops` (sin espacios, único)
   - **Nombre:** "Power Drops"
   - **Categoría:** "Físico"
   - **Descripción corta:** "Hidratación intensa 24h"
   - **Descripción larga:** "Lo recomendamos porque..."
   - **Activo:** ✅ (marcado)
3. Guardar

### Asignar productos a la campaña:

1. Ir a **Productos por campaña**
2. En el selector, elegir "JULIO-2026 - Campaña Julio 2026"
3. Rellenar:
   - **Producto:** Seleccionar "power-drops - Power Drops"
   - **Precio actual:** 17990
   - **Precio anterior:** 30000
   - **Fecha vigencia:** 2026-08-03
   - **Destacado:** ✅ (si quieres que aparezca en la landing)
   - **Envío gratis:** ✅ (si es uno de los 3 con envío gratis)
   - **Imagen:** Sube la foto del producto
4. Guardar

✅ **La landing se actualiza automáticamente** en tiempo real

---

## CAMBIAR CAMPAÑA CADA 21 DÍAS

### Checklist semanal (cada 21 días):

1. **Crear nueva campaña:**
   - Ir a Admin → Campañas
   - Crear campaña nueva con fechas del próximo período
   - Subir PDF actualizado

2. **Agregar productos:**
   - Ir a Catálogo maestro
   - Agregar nuevos productos o editar existentes

3. **Asignar a campaña:**
   - Ir a Productos por campaña
   - Seleccionar la nueva campaña
   - Asignar productos, precios, imágenes

4. **Activar:**
   - Hacer clic en **Guardar y activar**
   - La landing se actualiza automáticamente

5. **Verificar:**
   - Ir a la landing pública
   - Recargar la página
   - ✅ Deberías ver los nuevos productos

---

## TROUBLESHOOTING

### "No puedo acceder al admin"
- Verifica que el email y contraseña sean correctos
- Confirma que el usuario tiene `"admin": true` en `app_metadata`

### "La landing muestra datos antiguos"
- Recargar la página (Ctrl+F5 o Cmd+Shift+R)
- Esperar 30 segundos y recargar de nuevo
- Verificar que la campaña esté marcada como **Activa**

### "El PDF no se sube"
- Verificar que sea menor a 20 MB
- Intentar comprimir el PDF (usar herramientas online)

### "Las imágenes no aparecen"
- Verificar que sean JPEG, PNG, WebP o SVG
- Verificar que sean menores a 5 MB
- Recargar la página

### "Error de permisos en el admin"
- Verificar que Supabase esté corriendo
- Verificar que las credenciales sean correctas en `supabase-config.js`
- Verificar que el usuario tenga `"admin": true`

---

## ESTRUCTURA DE CARPETAS

```
kichi-landing/
├── public/                    ← Landing pública
│   ├── index.html            ← Página principal
│   ├── assets/
│   │   ├── img/              ← Imágenes estáticas
│   │   ├── js/
│   │   │   ├── landing-data.js       ← Config Supabase (EDITAR)
│   │   │   └── init-landing.js       ← Inicializador dinámico
│   │   └── docs/             ← PDFs
│   └── ...
├── admin/                     ← Panel administrador
│   ├── index.html            ← Login
│   ├── dashboard.html        ← Panel principal
│   ├── js/
│   │   ├── supabase-config.js        ← Config Supabase (EDITAR)
│   │   ├── auth.js           ← Autenticación
│   │   ├── campañas.js       ← Gestión de campañas
│   │   ├── productos.js      ← Gestión de productos
│   │   ├── textos-enlaces.js ← Textos y URLs
│   │   ├── secciones.js      ← Visibilidad
│   │   ├── prospectos.js     ← Leads
│   │   ├── metricas.js       ← Analytics
│   │   ├── admin.js          ← Orquestador
│   │   └── utils.js          ← Utilidades
│   └── ...
└── supabase/
    └── schema.sql            ← Base de datos (ya ejecutado)
```

---

## PRÓXIMOS PASOS

1. ✅ Instalar según esta guía
2. ✅ Crear primera campaña
3. ✅ Probar landing pública
4. ✅ Probar admin
5. ✅ Conectar dominio personalizado
6. ✅ Publicar en Netlify
7. ✅ Cambiar campaña cada 21 días

---

## SOPORTE

Si tienes dudas:
1. Revisa esta guía (Ctrl+F para buscar)
2. Verifica que seguiste todos los pasos
3. Contacta al equipo de desarrollo

**¡Tu landing está lista para funcionar! 🎉**
