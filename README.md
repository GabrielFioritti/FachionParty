# Fashion Party - Sitio Web

Sitio web para **Fashion Party**, salón de eventos infantiles, despedidas y reuniones en Uruguay.

## Estructura del proyecto

```
FashionParty/
├── frontend/     → Cloudflare Pages (sitio público + panel de agenda)
├── backend/      → Railway (API REST)
└── PostgreSQL    → Railway (base de datos)
```

## Funcionalidades

### Sitio público
- Landing page con branding (rosa y blanco)
- Enlace directo a WhatsApp: +598 98 656 914
- Enlace a Instagram: [@fashionparty2025](https://www.instagram.com/fashionparty2025/)
- Sección de servicios (eventos infantiles, despedidas, reuniones)

### Panel de agenda (`/admin`)
- Login protegido
- CRUD de reservas con campos:
  - Fecha, hora, niño/a, edad, talle
  - Entrada, menú 1, menú 2
  - Cantidad de niños y adultos
  - Seña, costos totales, notas
- Filtro por mes/año
- Resumen de señas y costos del mes

---

## Despliegue en Railway (Backend + PostgreSQL)

### 1. Crear proyecto en Railway

1. Entrá a [railway.app](https://railway.app) y creá un proyecto nuevo
2. Agregá un servicio **PostgreSQL** (Add Service → Database → PostgreSQL)
3. Agregá un servicio desde **GitHub** apuntando a la carpeta `backend/`

### 2. Variables de entorno del backend

En el servicio del backend, configurá estas variables:

| Variable | Valor |
|----------|-------|
| `DATABASE_URL` | Referencia automática al Postgres de Railway (`${{Postgres.DATABASE_URL}}`) |
| `JWT_SECRET` | Una clave larga y aleatoria (ej: generá una con `openssl rand -hex 32`) |
| `ADMIN_USERNAME` | Usuario para el panel (ej: `admin`) |
| `ADMIN_PASSWORD` | Contraseña segura para el panel |
| `CORS_ORIGIN` | URL de tu sitio en Cloudflare (ej: `https://fashionparty.pages.dev`) |
| `NODE_ENV` | `production` |
| `RUN_MIGRATE_ON_START` | `true` |

### 3. Deploy

Railway detectará Node.js automáticamente. El comando de inicio ejecuta la migración y levanta la API:

```
npm run migrate && npm start
```

Anotá la URL pública del backend (ej: `https://fashionparty-api.up.railway.app`).

---

## Despliegue en Cloudflare Pages (Frontend)

### 1. Subir el código a GitHub

Subí el repositorio completo a GitHub.

### 2. Crear proyecto en Cloudflare Pages

1. Entrá a [Cloudflare Dashboard](https://dash.cloudflare.com) → Pages → Create a project
2. Conectá tu repositorio de GitHub
3. Configurá el build:

| Campo | Valor |
|-------|-------|
| **Framework preset** | Vite |
| **Root directory** | `frontend` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |

### 3. Variable de entorno

| Variable | Valor |
|----------|-------|
| `VITE_API_URL` | URL del backend en Railway (sin `/` al final) |

### 4. Deploy

Cloudflare construirá y publicará el sitio. La ruta `/admin` funciona gracias al archivo `_redirects`.

---

## Desarrollo local

### Backend

```bash
cd backend
cp .env.example .env
# Editá .env con tu DATABASE_URL local o de Railway
npm install
npm run migrate
npm run dev
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Abrí `http://localhost:5173` para el sitio y `http://localhost:5173/admin` para la agenda.

---

## Credenciales por defecto (solo desarrollo)

- Usuario: `admin`
- Contraseña: `fashionparty2025`

**Cambiá estas credenciales en producción** usando las variables `ADMIN_USERNAME` y `ADMIN_PASSWORD` en Railway.

---

## API Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/login` | No | Login admin |
| GET | `/api/reservas?mes=&anio=` | Sí | Listar reservas |
| POST | `/api/reservas` | Sí | Crear reserva |
| PUT | `/api/reservas/:id` | Sí | Actualizar reserva |
| DELETE | `/api/reservas/:id` | Sí | Eliminar reserva |
