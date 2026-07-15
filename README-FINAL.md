# 🎨 KICHI BELLEZA HOLÍSTICA - LANDING ADMINISTRABLE

## ¿Qué es esto?

Tu landing page profesional con **panel administrador** para cambiar campañas cada 21 días sin tocar código.

**Características principales:**
- ✅ Landing visual hermosa con estética Kintsugi
- ✅ Panel admin para gestionar todo (`/admin/`)
- ✅ Base de datos Supabase (backend dinámico)
- ✅ Cambios de campaña en 10-15 minutos
- ✅ Dominio personalizado + Netlify
- ✅ Métricas y prospectos integrados

---

## 📋 Archivos Importantes

| Archivo | Propósito |
|---------|-----------|
| **GUIA-INSTALACION.md** | 👈 **COMIENZA AQUÍ** - Paso a paso para instalar |
| **CAMBIAR-CAMPANA-21-DIAS.md** | Cómo cambiar campaña cada 21 días |
| **CHECKLIST-PRUEBAS.md** | Verificar que todo funciona antes de publicar |
| `public/index.html` | Landing pública (no editar) |
| `admin/dashboard.html` | Panel administrador |
| `supabase/schema.sql` | Base de datos (ejecutar una sola vez) |

---

## ⚡ INICIO RÁPIDO

### 1. Lee la guía de instalación
```
GUIA-INSTALACION.md
```

### 2. Sigue estos pasos (30-45 minutos):
1. Crear proyecto en Supabase
2. Ejecutar schema SQL
3. Crear usuario admin
4. Configurar credenciales
5. Publicar en Netlify
6. Crear primera campaña

### 3. Verifica todo funciona
```
CHECKLIST-PRUEBAS.md
```

### 4. Cambia campaña cada 21 días
```
CAMBIAR-CAMPANA-21-DIAS.md
```

---

## 🏗️ Estructura del Proyecto

```
kichi-landing/
├── public/                    ← Landing pública
│   ├── index.html            ← Página principal (no editar)
│   ├── assets/
│   │   ├── img/              ← Imágenes estáticas
│   │   ├── js/
│   │   │   ├── init-landing.js       ← EDITAR: Credenciales Supabase
│   │   │   └── landing-data.js       ← Config
│   │   └── docs/             ← PDFs
│   └── ...
│
├── admin/                     ← Panel administrador
│   ├── index.html            ← Login
│   ├── dashboard.html        ← Panel (no editar)
│   ├── js/
│   │   ├── supabase-config.js        ← EDITAR: Credenciales Supabase
│   │   ├── auth.js           ← Autenticación (no editar)
│   │   ├── campañas.js       ← Campañas (no editar)
│   │   ├── productos.js      ← Productos (no editar)
│   │   ├── textos-enlaces.js ← Textos (no editar)
│   │   ├── secciones.js      ← Visibilidad (no editar)
│   │   ├── prospectos.js     ← Leads (no editar)
│   │   ├── metricas.js       ← Analytics (no editar)
│   │   ├── admin.js          ← Orquestador (no editar)
│   │   └── utils.js          ← Utilidades (no editar)
│   └── ...
│
├── supabase/
│   └── schema.sql            ← Base de datos (ejecutar una sola vez)
│
├── GUIA-INSTALACION.md       ← 👈 COMIENZA AQUÍ
├── CAMBIAR-CAMPANA-21-DIAS.md
├── CHECKLIST-PRUEBAS.md
└── README-FINAL.md           ← Este archivo

```

---

## 🔑 Archivos a Editar

Solo necesitas editar **2 archivos** con tus credenciales de Supabase:

### 1. `admin/js/supabase-config.js`
```javascript
const SUPABASE_URL = 'TU_URL_DE_SUPABASE';  // ← Reemplazar
const SUPABASE_KEY = 'TU_CLAVE_PUBLICA_DE_SUPABASE';  // ← Reemplazar
```

### 2. `public/assets/js/init-landing.js`
```javascript
const SUPABASE_URL = 'TU_URL_DE_SUPABASE';  // ← Reemplazar (igual que arriba)
const SUPABASE_KEY = 'TU_CLAVE_PUBLICA_DE_SUPABASE';  // ← Reemplazar (igual que arriba)
```

**Eso es todo.** El resto está automático.

---

## 🚀 Flujo de Trabajo

### Cada 21 días:

```
1. Ir a /admin/
   ↓
2. Crear nueva campaña
   ↓
3. Agregar productos
   ↓
4. Asignar a campaña
   ↓
5. Activar campaña
   ↓
6. ✅ Landing se actualiza automáticamente
```

---

## 🔐 Seguridad

- ✅ Credenciales de Supabase protegidas
- ✅ Solo admin puede editar datos
- ✅ Landing puede leer datos públicos
- ✅ Contraseña admin fuerte recomendada
- ✅ HTTPS en Netlify (automático)

---

## 📊 Qué puedes hacer en el Admin

| Módulo | Funcionalidad |
|--------|---------------|
| **Campañas** | Crear, editar, activar campañas (21 días cada una) |
| **Catálogo maestro** | Agregar/editar productos base |
| **Productos por campaña** | Asignar productos, precios, imágenes, destacados, envío gratis |
| **Textos y enlaces** | Editar textos de la landing y URLs de redes sociales |
| **Visibilidad** | Mostrar/ocultar secciones, cambiar orden |
| **Prospectos** | Ver leads, cambiar estado (nuevo, contactado, cerrado, archivado) |
| **Métricas** | Ver eventos: visitas, clics, descargas, etc. |

---

## 📱 Responsive

La landing se ve perfecta en:
- ✅ Desktop (1920px, 1440px, 1024px)
- ✅ Tablet (768px)
- ✅ Mobile (375px, 414px)

---

## 🎨 Diseño Kintsugi

La landing mantiene la estética original:
- ✅ Paleta de colores: Rosa suave, oro, crema
- ✅ Tipografía: Cormorant Garamond + Inter
- ✅ Grietas doradas decorativas
- ✅ Modales interactivos
- ✅ Chatbot Kichi

---

## 🌐 Publicación

### Opción 1: Netlify (recomendado)
1. Crear cuenta en [netlify.com](https://netlify.com)
2. Arrastrar carpeta del proyecto
3. ✅ Landing en vivo en 2 minutos

### Opción 2: Dominio personalizado
1. Comprar dominio (ej: kichi.com)
2. Conectar a Netlify
3. ✅ Landing en tu dominio en 24-48 horas

---

## ⚙️ Tecnología

- **Frontend:** HTML, CSS, JavaScript vanilla
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Hosting:** Netlify
- **Base de datos:** PostgreSQL
- **Almacenamiento:** Supabase Storage (imágenes y PDFs)

---

## 📞 Soporte

Si tienes dudas:
1. Lee **GUIA-INSTALACION.md** (sección Troubleshooting)
2. Revisa **CHECKLIST-PRUEBAS.md**
3. Verifica que seguiste todos los pasos

---

## ✅ Checklist Final

Antes de publicar:
- [ ] Leí GUIA-INSTALACION.md
- [ ] Creé proyecto en Supabase
- [ ] Ejecuté schema SQL
- [ ] Creé usuario admin
- [ ] Configuré credenciales en 2 archivos
- [ ] Probé admin y landing localmente
- [ ] Pasé CHECKLIST-PRUEBAS.md
- [ ] Publiqué en Netlify
- [ ] Conecté dominio personalizado (opcional)
- [ ] Creé primera campaña
- [ ] ✅ Landing en vivo

---

## 🎉 ¡Listo!

Tu landing está lista para:
- 🚀 Recibir tráfico
- 📊 Registrar métricas
- 💰 Vender productos
- 📈 Escalar tu negocio
- 🔄 Cambiar campañas cada 21 días sin código

**Próximo paso:** Lee `GUIA-INSTALACION.md` y comienza la instalación.

---

**Creado con ❤️ para Kichi Belleza Holística**
