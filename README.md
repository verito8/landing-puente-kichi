# KICHI – PROYECTO CANÓNICO

Este paquete reemplaza todas las versiones y fragmentos anteriores.

## Qué incluye
- Landing visual original con estética Kichi/Kintsugi.
- Imágenes originales de la maqueta.
- Panel `/admin` con módulos de campañas, productos, productos por campaña, textos, enlaces, visibilidad, prospectos y métricas.
- SQL consolidado de Supabase.
- Storage para imágenes y recursos.
- Función pública para obtener la campaña activa.

## Qué NO incluye
El catálogo PDF original de ~75 MB, porque supera el límite de 20 MB definido para el proyecto. Debe comprimirse y subirse desde el panel.

## Pasos
1. Crear un proyecto en Supabase.
2. Ejecutar `supabase/schema.sql` una sola vez.
3. Crear manualmente el usuario administrador en Supabase Auth.
4. Añadir en `app_metadata` del usuario: `{ "admin": true }`.
5. Completar URL y clave pública en:
   - `admin/js/supabase-config.js`
   - `public/assets/js/landing-data.js`
6. Publicar la carpeta completa en Netlify.
7. Abrir `/admin/` para administrar.
8. Cargar la campaña vigente, productos, imágenes y catálogo comprimido.

## Instrucción para Emergent
No rediseñar la landing. Conservar paleta, estética kintsugi, imágenes, textos y distribución.
Usar este paquete como única fuente válida. No mezclar con código anterior.
Antes de publicar, probar:
- login administrador;
- crear/activar campaña;
- catálogo PDF menor a 20 MB;
- productos y destacados;
- máximo 3 envío gratis;
- edición de textos y enlaces;
- visibilidad;
- prospectos;
- métricas;
- lectura pública de campaña activa.

## Nota
El archivo `public/index.html` sigue siendo la landing visual estática original. Emergent debe conectar sus elementos a `obtener_campana_activa_datos`, `config_textos`, `enlaces` y `secciones` sin alterar el diseño.
