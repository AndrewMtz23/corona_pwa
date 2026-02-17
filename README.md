# 🍺 Corona Festival - Sistema de Horarios PWA

Sistema de gestión de horarios para festivales implementando **Patrón Mediator** y **Patrón Adapter** con Next.js, Prisma y PWA.

## 🎯 Características

- ✅ **Patrón Mediator**: Valida traslapes de horarios antes de guardar
- ✅ **Patrón Adapter**: Transforma datos de BD a formato simplificado para frontend
- ✅ **PWA**: Instalable en móvil y funciona offline
- ✅ **Roles**: Admin (gestión) y Viewer (consulta)
- ✅ **Migración**: Demo de transformación de datos legacy
- ✅ **UI/UX**: Estética oscura tipo festival con Tailwind CSS

## 🚀 Instalación en 5 Minutos

### 1. Crear proyecto e instalar dependencias

```bash
npx create-next-app@latest corona --typescript --tailwind --eslint
cd corona
npm install prisma @prisma/client next-pwa lucide-react
```

### 2. Configurar Prisma

```bash
npx prisma init
```

**Pega el contenido de `prisma/schema.prisma` que está en este proyecto**

Luego ejecuta:

```bash
npx prisma generate
npx prisma db push
```

### 3. Copiar todos los archivos

Copia todos los archivos de este proyecto a tu carpeta `corona`:

- `/src/lib/` → Mediator y Adapter
- `/src/components/` → Componentes React
- `/src/app/` → Páginas y API routes
- `/public/` → Manifest y assets
- `next.config.js` → Configuración PWA
- `.env` → Variables de entorno

### 4. Crear iconos PWA

Necesitas crear dos iconos en `/public/`:

- `icon-192x192.png` (192x192 px)
- `icon-512x512.png` (512x512 px)

Puedes usar cualquier imagen del logo de Corona o crear un icono simple con texto.

**Comando rápido para crear icono de prueba:**

```bash
# Instalar imagemagick si no lo tienes
# macOS: brew install imagemagick
# Ubuntu: sudo apt-get install imagemagick

# Crear icono amarillo de 192x192
convert -size 192x192 xc:#EAB308 -gravity center -pointsize 48 -fill black -annotate +0+0 "🍺" public/icon-192x192.png

# Crear icono de 512x512
convert -size 512x512 xc:#EAB308 -gravity center -pointsize 128 -fill black -annotate +0+0 "🍺" public/icon-512x512.png
```

### 5. Ejecutar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
corona/
├── prisma/
│   └── schema.prisma          # Modelos Band y Schedule
├── src/
│   ├── lib/
│   │   ├── mediator.ts        # ✅ Patrón Mediator
│   │   └── adapter.ts         # ✅ Patrón Adapter
│   ├── components/
│   │   ├── ScheduleForm.tsx   # Formulario admin
│   │   ├── ScheduleList.tsx   # Lista para viewers
│   │   └── PWAInstall.tsx     # Botón instalar PWA
│   └── app/
│       ├── api/
│       │   ├── bands/route.ts    # API de bandas
│       │   └── schedules/route.ts # API de horarios
│       ├── admin/page.tsx     # Vista administrador
│       ├── viewer/page.tsx    # Vista espectador
│       ├── migrate/page.tsx   # Demo migración
│       └── page.tsx           # Home
├── public/
│   ├── manifest.json          # Configuración PWA
│   ├── icon-192x192.png       # Icono PWA
│   └── icon-512x512.png       # Icono PWA
└── next.config.js             # Config Next + PWA
```

## 🎨 Rutas Principales

| Ruta | Descripción |
|------|-------------|
| `/` | Página de inicio con selección de rol |
| `/admin` | Panel de administración (crear bandas y horarios) |
| `/viewer` | Vista pública optimizada para móvil |
| `/migrate` | Demo de migración de datos legacy |

## 🔧 Patrones de Diseño Implementados

### 1️⃣ Patrón Mediator

**Archivo**: `src/lib/mediator.ts`

**Responsabilidad**: 
- Actúa como intermediario entre los componentes y la BD
- Valida traslapes de horarios antes de guardar
- Centraliza la lógica de negocio

**Ejemplo de uso**:
```typescript
// Los componentes NO llaman a Prisma directamente
// Llaman al Mediator que valida y ejecuta
await scheduleMediator.createSchedule({
  bandId: "...",
  startTime: new Date(),
  endTime: new Date(),
  stage: "Escenario Principal"
});
```

### 2️⃣ Patrón Adapter

**Archivo**: `src/lib/adapter.ts`

**Responsabilidad**:
- Transforma objetos de BD (fechas ISO complejas) a formato simplificado
- Adapta datos legacy al nuevo formato
- Proporciona utilidades de filtrado y agrupación

**Ejemplo de uso**:
```typescript
// Transforma Schedule de BD a SimplifiedSchedule
const simplified = scheduleAdapter.adaptSchedule(scheduleFromDB);
// Resultado: { time: "14:00 - 15:00", duration: "60 min", ... }

// Migración de datos legacy
const newFormat = scheduleAdapter.adaptLegacySchedule({
  banda: "...",
  inicio: "14:00",
  fin: "15:00"
});
```

## 📱 PWA - Instalación

### Desktop (Chrome/Edge):
1. Visita `http://localhost:3000`
2. Busca el ícono de instalación en la barra de direcciones
3. Click en "Instalar"

### Mobile (Android/iOS):
1. Abre en navegador
2. Safari (iOS): Compartir → Agregar a pantalla de inicio
3. Chrome (Android): Menú → Instalar app

## 🗃️ Base de Datos (Prisma)

### Modelos:

**Band** (Banda):
- id (String)
- name (String)
- genre (String)
- schedules (Relation)

**Schedule** (Horario):
- id (String)
- bandId (String)
- band (Relation)
- startTime (DateTime)
- endTime (DateTime)
- stage (String)

### Comandos útiles:

```bash
# Ver base de datos en navegador
npx prisma studio

# Reset de BD
npx prisma migrate reset

# Regenerar cliente
npx prisma generate
```

## 🎯 Flujo de Trabajo Completo

### Como Administrador:

1. Ir a `/admin`
2. Crear bandas (nombre + género)
3. Crear horarios:
   - Seleccionar banda
   - Seleccionar escenario
   - Definir fecha y horas
4. El **Mediator** valida automáticamente que no haya traslapes
5. Si hay conflicto, muestra error

### Como Espectador:

1. Ir a `/viewer`
2. Ver horarios con el formato adaptado:
   - Horario simplificado ("14:00 - 15:00")
   - Duración calculada ("60 min")
   - Badge de "EN VIVO" si está tocando ahora
3. Filtrar por escenario
4. Instalar PWA para acceso rápido

### Demo de Migración:

1. Ir a `/migrate`
2. Ver datos en formato legacy (JSON viejo)
3. Click "Transformar" → El **Adapter** convierte al nuevo formato
4. Click "Migrar" → El **Mediator** valida y guarda en BD
5. Ver resultados en `/admin`

## 🛠️ Tecnologías

- **Next.js 14** (App Router)
- **TypeScript**
- **Prisma ORM**
- **SQLite** (BD local)
- **Tailwind CSS**
- **Lucide React** (Iconos)
- **next-pwa** (PWA)

## 📝 Notas Importantes

1. **Iconos PWA**: Asegúrate de tener `icon-192x192.png` y `icon-512x512.png` en `/public/`
2. **SQLite**: La BD se crea en `prisma/dev.db` (no subir a git)
3. **Desarrollo**: PWA está deshabilitada en dev mode (solo en producción)
4. **Validación**: El Mediator valida traslapes en el mismo escenario

## 🚀 Deploy

### Vercel (Recomendado):

```bash
npm run build
# Subir a Vercel
```

**Importante**: Vercel NO soporta SQLite. Para producción usa PostgreSQL o MySQL.

### Cambiar a PostgreSQL:

```prisma
// En schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

```bash
# En .env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
```

## ✅ Checklist de Validación

- [ ] Patrón Mediator implementado en `lib/mediator.ts`
- [ ] Patrón Adapter implementado en `lib/adapter.ts`
- [ ] Validación de traslapes funcional
- [ ] Transformación de datos legacy funcional
- [ ] PWA instalable en móvil
- [ ] UI con estética oscura tipo festival
- [ ] Ruta `/admin` funcional
- [ ] Ruta `/viewer` funcional
- [ ] Ruta `/migrate` funcional
- [ ] Iconos PWA creados

## 🤝 Contribuir

Este es un proyecto educativo para demostrar patrones de diseño. ¡Pull requests bienvenidos!

## 📄 Licencia

MIT - Úsalo como quieras 🚀

---

**Creado con 🍺 para el Corona Festival**
