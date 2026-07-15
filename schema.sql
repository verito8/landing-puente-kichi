
-- KICHI - ESQUEMA CANÓNICO SUPABASE
create extension if not exists "pgcrypto";

create or replace function public.update_timestamp()
returns trigger
language plpgsql
as $$
begin
  new.actualizado = now();
  return new;
end;
$$;

create table if not exists public.campañas (
  id bigint generated always as identity primary key,
  nombre text not null,
  numero_campana text not null unique,
  fecha_inicio date not null,
  fecha_fin date not null,
  url_catalogo text not null default '',
  estado text not null default 'borrador'
    check (estado in ('borrador','activa','finalizada')),
  activa boolean not null default false,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now(),
  check (fecha_fin >= fecha_inicio)
);

create unique index if not exists idx_unica_campana_activa
on public.campañas (activa) where activa = true;

create table if not exists public.productos (
  id bigint generated always as identity primary key,
  codigo varchar(50) unique,
  nombre text not null,
  descripcion_corta text not null default '',
  descripcion_larga text not null default '',
  url_destino text not null default '',
  texto_boton text not null default 'Ver más',
  autor text,
  aviso_afiliado text,
  categoria text not null default 'fisico'
    check (categoria in ('fisico','digital','libro')),
  activo boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);

create table if not exists public.campana_productos (
  id bigint generated always as identity primary key,
  campana_id bigint not null references public.campañas(id) on delete cascade,
  producto_id bigint not null references public.productos(id) on delete restrict,
  nombre_personalizado text,
  descripcion_corta_campana text,
  descripcion_larga_campana text,
  precio_actual numeric(10,2) not null default 0 check (precio_actual >= 0),
  precio_anterior numeric(10,2) check (precio_anterior is null or precio_anterior >= 0),
  fecha_vigencia date,
  url_imagen text,
  destacado boolean not null default false,
  activo boolean not null default true,
  orden smallint not null default 100,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now(),
  unique(campana_id, producto_id)
);

create table if not exists public.envio_gratis (
  id bigint generated always as identity primary key,
  campana_id bigint not null references public.campañas(id) on delete cascade,
  campana_producto_id bigint not null references public.campana_productos(id) on delete cascade,
  activo boolean not null default true,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now(),
  unique(campana_id, campana_producto_id)
);

create table if not exists public.config_textos (
  id bigint generated always as identity primary key,
  clave text not null unique,
  contenido text not null default '',
  seccion text not null default 'general',
  actualizado timestamptz not null default now()
);

create table if not exists public.enlaces (
  id bigint generated always as identity primary key,
  clave text not null unique,
  url text not null default '#',
  etiqueta text not null default ''
);

create table if not exists public.secciones (
  id bigint generated always as identity primary key,
  nombre text not null unique,
  visible boolean not null default false,
  orden smallint not null default 100,
  actualizado timestamptz not null default now()
);

create table if not exists public.metricas (
  id bigint generated always as identity primary key,
  tipo_evento text not null check (tipo_evento in (
    'visita_landing','clic_registro','clic_android','clic_iphone',
    'apertura_catalogo','clic_producto','clic_envio_gratis','clic_red_social',
    'clic_kichibot','clic_emprendimiento','envio_formulario_emprendimiento',
    'clic_kofi','clic_afiliado'
  )),
  referencia text not null default '',
  pagina text not null default '/',
  session_id_anonimo text,
  fecha timestamptz not null default now()
);

create table if not exists public.prospectos (
  id bigint generated always as identity primary key,
  nombre text not null,
  correo text,
  whatsapp text,
  mensaje text,
  interes text not null default 'emprendimiento',
  consentimiento boolean not null default false,
  fecha_consentimiento timestamptz,
  estado text not null default 'nuevo'
    check (estado in ('nuevo','contactado','cerrado','archivado')),
  creado timestamptz not null default now(),
  check (correo is not null or whatsapp is not null)
);

-- Triggers de fecha
drop trigger if exists trg_campañas_updated on public.campañas;
create trigger trg_campañas_updated before update on public.campañas
for each row execute function public.update_timestamp();

drop trigger if exists trg_productos_updated on public.productos;
create trigger trg_productos_updated before update on public.productos
for each row execute function public.update_timestamp();

drop trigger if exists trg_campana_productos_updated on public.campana_productos;
create trigger trg_campana_productos_updated before update on public.campana_productos
for each row execute function public.update_timestamp();

drop trigger if exists trg_envio_gratis_updated on public.envio_gratis;
create trigger trg_envio_gratis_updated before update on public.envio_gratis
for each row execute function public.update_timestamp();

drop trigger if exists trg_config_textos_updated on public.config_textos;
create trigger trg_config_textos_updated before update on public.config_textos
for each row execute function public.update_timestamp();

drop trigger if exists trg_secciones_updated on public.secciones;
create trigger trg_secciones_updated before update on public.secciones
for each row execute function public.update_timestamp();

-- Activación transaccional de campaña
create or replace function public.activar_campana(p_campana_id bigint)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.campañas
  set activa = false, estado = 'finalizada'
  where activa = true and id <> p_campana_id;

  update public.campañas
  set activa = true, estado = 'activa'
  where id = p_campana_id;

  if not found then
    raise exception 'Campaña no encontrada';
  end if;
end;
$$;

-- Límite de 5 destacados
create or replace function public.verificar_limite_destacados()
returns trigger
language plpgsql
as $$
declare cantidad int;
begin
  if new.destacado and new.activo then
    select count(*) into cantidad
    from public.campana_productos
    where campana_id = new.campana_id
      and destacado = true
      and activo = true
      and id is distinct from new.id;
    if cantidad >= 5 then
      raise exception 'Solo se permiten hasta 5 productos destacados por campaña';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_limite_destacados on public.campana_productos;
create trigger trg_limite_destacados
before insert or update of destacado, activo on public.campana_productos
for each row execute function public.verificar_limite_destacados();

-- Validación y límite de envío gratis
create or replace function public.validar_envio_gratis()
returns trigger
language plpgsql
as $$
declare cp_campana bigint; cantidad int;
begin
  select campana_id into cp_campana
  from public.campana_productos
  where id = new.campana_producto_id;

  if cp_campana is null or cp_campana <> new.campana_id then
    raise exception 'El producto no pertenece a esta campaña';
  end if;

  if new.activo then
    select count(*) into cantidad
    from public.envio_gratis
    where campana_id = new.campana_id
      and activo = true
      and id is distinct from new.id;
    if cantidad >= 3 then
      raise exception 'Esta campaña ya tiene tres productos de envío gratis';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_validar_envio_gratis on public.envio_gratis;
create trigger trg_validar_envio_gratis
before insert or update on public.envio_gratis
for each row execute function public.validar_envio_gratis();

-- RLS
alter table public.campañas enable row level security;
alter table public.productos enable row level security;
alter table public.campana_productos enable row level security;
alter table public.envio_gratis enable row level security;
alter table public.config_textos enable row level security;
alter table public.enlaces enable row level security;
alter table public.secciones enable row level security;
alter table public.metricas enable row level security;
alter table public.prospectos enable row level security;

-- Función helper de admin
create or replace function public.es_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'admin')::boolean, false);
$$;

-- Políticas: campañas
drop policy if exists campañas_public_select on public.campañas;
create policy campañas_public_select on public.campañas for select using (activa = true);
drop policy if exists campañas_admin_all on public.campañas;
create policy campañas_admin_all on public.campañas for all
using (public.es_admin()) with check (public.es_admin());

-- productos
drop policy if exists productos_public_select on public.productos;
create policy productos_public_select on public.productos for select using (activo = true);
drop policy if exists productos_admin_all on public.productos;
create policy productos_admin_all on public.productos for all
using (public.es_admin()) with check (public.es_admin());

-- campana_productos
drop policy if exists cp_public_select on public.campana_productos;
create policy cp_public_select on public.campana_productos for select using (
  activo = true and exists (
    select 1 from public.campañas c where c.id = campana_id and c.activa = true
  )
);
drop policy if exists cp_admin_all on public.campana_productos;
create policy cp_admin_all on public.campana_productos for all
using (public.es_admin()) with check (public.es_admin());

-- envio_gratis
drop policy if exists eg_public_select on public.envio_gratis;
create policy eg_public_select on public.envio_gratis for select using (
  activo = true and exists (
    select 1 from public.campañas c where c.id = campana_id and c.activa = true
  )
);
drop policy if exists eg_admin_all on public.envio_gratis;
create policy eg_admin_all on public.envio_gratis for all
using (public.es_admin()) with check (public.es_admin());

-- config_textos
drop policy if exists textos_public_select on public.config_textos;
create policy textos_public_select on public.config_textos for select using (true);
drop policy if exists textos_admin_all on public.config_textos;
create policy textos_admin_all on public.config_textos for all
using (public.es_admin()) with check (public.es_admin());

-- enlaces
drop policy if exists enlaces_public_select on public.enlaces;
create policy enlaces_public_select on public.enlaces for select using (true);
drop policy if exists enlaces_admin_all on public.enlaces;
create policy enlaces_admin_all on public.enlaces for all
using (public.es_admin()) with check (public.es_admin());

-- secciones
drop policy if exists secciones_public_select on public.secciones;
create policy secciones_public_select on public.secciones for select using (visible = true);
drop policy if exists secciones_admin_all on public.secciones;
create policy secciones_admin_all on public.secciones for all
using (public.es_admin()) with check (public.es_admin());

-- métricas
drop policy if exists metricas_public_insert on public.metricas;
create policy metricas_public_insert on public.metricas for insert with check (true);
drop policy if exists metricas_admin_select on public.metricas;
create policy metricas_admin_select on public.metricas for select using (public.es_admin());

-- prospectos
drop policy if exists prospectos_public_insert on public.prospectos;
create policy prospectos_public_insert on public.prospectos for insert
with check (consentimiento = true);
drop policy if exists prospectos_admin_all on public.prospectos;
create policy prospectos_admin_all on public.prospectos for all
using (public.es_admin()) with check (public.es_admin());

-- Datos iniciales
insert into public.secciones(nombre, visible, orden) values
('inicio',true,10),('recomendaciones',true,20),('pasos',true,30),
('envio_gratis',true,40),('marca',true,50),('kichibot',true,60),
('footer',true,70),('productos_digitales',false,80),('libros_recomendados',false,90)
on conflict (nombre) do nothing;

insert into public.config_textos(clave,contenido,seccion) values
('hero_titulo','¿Qué lugar ocupas hoy en tu lista de prioridades?','inicio'),
('hero_subtitulo','En Kichi creemos que tu belleza y tu bienestar no son un lujo, son tu derecho cada día.','inicio'),
('recomendaciones_titulo','Estas son nuestras favoritas','recomendaciones'),
('envio_gratis_titulo','Elige 1 y te regalamos el envío de tu compra','envio_gratis'),
('kichibot_saludo','Hola, soy Kichi 💜','kichibot'),
('footer_texto','Tu belleza y tu bienestar son tu derecho, cada día.','footer')
on conflict (clave) do nothing;

insert into public.enlaces(clave,url,etiqueta) values
('registro_member','#','Registro Member'),
('descarga_android','#','Android'),
('descarga_iphone','#','iPhone'),
('catalogo','#','Catálogo'),
('facebook','#','Facebook'),
('tiktok','#','TikTok'),
('whatsapp','#','WhatsApp'),
('kofi','#','Ko-fi'),
('afiliados','#','Afiliados'),
('correo_contacto','#','Correo')
on conflict (clave) do nothing;

-- Storage
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('imagenes','imagenes',true,5242880,array['image/jpeg','image/png','image/webp','image/svg+xml'])
on conflict (id) do update set file_size_limit=excluded.file_size_limit, allowed_mime_types=excluded.allowed_mime_types;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('recursos','recursos',true,20971520,array[
'application/pdf',
'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
'application/vnd.openxmlformats-officedocument.presentationml.presentation',
'text/plain'])
on conflict (id) do update set file_size_limit=excluded.file_size_limit, allowed_mime_types=excluded.allowed_mime_types;

-- storage policies
drop policy if exists imagenes_public_select on storage.objects;
create policy imagenes_public_select on storage.objects for select using (bucket_id='imagenes');
drop policy if exists imagenes_admin_insert on storage.objects;
create policy imagenes_admin_insert on storage.objects for insert with check (bucket_id='imagenes' and public.es_admin());
drop policy if exists imagenes_admin_update on storage.objects;
create policy imagenes_admin_update on storage.objects for update
using (bucket_id='imagenes' and public.es_admin())
with check (bucket_id='imagenes' and public.es_admin());
drop policy if exists imagenes_admin_delete on storage.objects;
create policy imagenes_admin_delete on storage.objects for delete using (bucket_id='imagenes' and public.es_admin());

drop policy if exists recursos_public_select on storage.objects;
create policy recursos_public_select on storage.objects for select using (bucket_id='recursos');
drop policy if exists recursos_admin_insert on storage.objects;
create policy recursos_admin_insert on storage.objects for insert with check (bucket_id='recursos' and public.es_admin());
drop policy if exists recursos_admin_update on storage.objects;
create policy recursos_admin_update on storage.objects for update
using (bucket_id='recursos' and public.es_admin())
with check (bucket_id='recursos' and public.es_admin());
drop policy if exists recursos_admin_delete on storage.objects;
create policy recursos_admin_delete on storage.objects for delete using (bucket_id='recursos' and public.es_admin());

-- RPC pública para landing
create or replace function public.obtener_campana_activa_datos()
returns table(
  campana_id bigint,
  campana_numero text,
  campana_nombre text,
  campana_inicio date,
  campana_fin date,
  campana_catalogo_url text,
  productos_destacados jsonb,
  productos_envio_gratis jsonb,
  productos_lista jsonb
)
language sql
security definer
set search_path=''
as $$
select
  c.id,
  c.numero_campana,
  c.nombre,
  c.fecha_inicio,
  c.fecha_fin,
  c.url_catalogo,
  coalesce((
    select jsonb_agg(x.obj order by x.orden)
    from (
      select cp.orden,
        jsonb_build_object(
          'codigo',p.codigo,'nombre',coalesce(cp.nombre_personalizado,p.nombre),
          'descripcion_corta',coalesce(cp.descripcion_corta_campana,p.descripcion_corta),
          'descripcion_larga',coalesce(cp.descripcion_larga_campana,p.descripcion_larga),
          'fecha_vigencia',cp.fecha_vigencia,'precio_actual',cp.precio_actual,
          'precio_anterior',cp.precio_anterior,'url_imagen',cp.url_imagen,
          'url_destino',p.url_destino,'texto_boton',p.texto_boton,
          'categoria',p.categoria,'orden',cp.orden
        ) obj
      from public.campana_productos cp
      join public.productos p on p.id=cp.producto_id
      where cp.campana_id=c.id and cp.activo and cp.destacado and p.activo
      order by cp.orden limit 5
    ) x
  ),'[]'::jsonb),
  coalesce((
    select jsonb_agg(x.obj order by x.orden)
    from (
      select cp.orden,
        jsonb_build_object(
          'codigo',p.codigo,'nombre',coalesce(cp.nombre_personalizado,p.nombre),
          'descripcion_corta',coalesce(cp.descripcion_corta_campana,p.descripcion_corta),
          'descripcion_larga',coalesce(cp.descripcion_larga_campana,p.descripcion_larga),
          'fecha_vigencia',cp.fecha_vigencia,'precio_actual',cp.precio_actual,
          'precio_anterior',cp.precio_anterior,'url_imagen',cp.url_imagen,
          'url_destino',p.url_destino,'texto_boton',p.texto_boton,
          'categoria',p.categoria,'orden',cp.orden
        ) obj
      from public.envio_gratis eg
      join public.campana_productos cp on cp.id=eg.campana_producto_id
      join public.productos p on p.id=cp.producto_id
      where eg.campana_id=c.id and eg.activo and cp.activo and p.activo
      order by cp.orden limit 3
    ) x
  ),'[]'::jsonb),
  coalesce((
    select jsonb_agg(
      jsonb_build_object(
        'codigo',p.codigo,'nombre',coalesce(cp.nombre_personalizado,p.nombre),
        'descripcion_corta',coalesce(cp.descripcion_corta_campana,p.descripcion_corta),
        'descripcion_larga',coalesce(cp.descripcion_larga_campana,p.descripcion_larga),
        'fecha_vigencia',cp.fecha_vigencia,'precio_actual',cp.precio_actual,
        'precio_anterior',cp.precio_anterior,'url_imagen',cp.url_imagen,
        'url_destino',p.url_destino,'texto_boton',p.texto_boton,
        'categoria',p.categoria,'orden',cp.orden,'destacado',cp.destacado
      ) order by cp.orden
    )
    from public.campana_productos cp
    join public.productos p on p.id=cp.producto_id
    where cp.campana_id=c.id and cp.activo and p.activo
  ),'[]'::jsonb)
from public.campañas c
where c.activa=true and current_date between c.fecha_inicio and c.fecha_fin
order by c.fecha_inicio desc
limit 1;
$$;

revoke all on function public.obtener_campana_activa_datos() from public;
grant execute on function public.obtener_campana_activa_datos() to anon, authenticated;
