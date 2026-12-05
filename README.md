<div align="center">

# ✂️ Navaja Azul

**Barbería clásica con reserva de citas, panel de cliente y panel administrativo.**

[![Frontend](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)](https://t3-react-seven.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render&logoColor=black)](https://t3-react-1.onrender.com/api/health)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/Material%20UI-9-007FFF?logo=mui&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)

</div>

---

## 🔗 Enlaces

| Qué | Enlace |
|---|---|
| 🌐 **Aplicación (frontend en Vercel)** | https://t3-react-seven.vercel.app/ |
| ⚙️ **API (backend en Render)** | https://t3-react-1.onrender.com/ |
| 💚 **Comprobar que la API está viva** | https://t3-react-1.onrender.com/api/health |
| 📦 **Repositorio** | https://github.com/alejacantero/t3_react |

> ⏳ **Importante:** el backend está en el plan gratuito de Render, que **duerme el servidor tras unos minutos sin uso**. La primera petición después de un rato puede tardar cerca de un minuto en responder. Si el inicio de sesión no responde, abre primero el enlace de `/api/health`, espera a que muestre `{"status":"ok"}` y vuelve a intentar.

---

## 🧪 Guía de prueba para el profesor

**Aplicación en línea:** https://t3-react-seven.vercel.app/

> ⏳ **Antes de empezar:** el servidor (plan gratuito de Render) se duerme si pasa un rato sin uso. Abre primero https://t3-react-1.onrender.com/api/health y espera a que muestre `{"status":"ok"}` (puede tardar cerca de un minuto). Después entra a la aplicación.

### Usuarios iniciales

| Rol | Usuario | Correo | Contraseña |
|---|---|---|---|
| Administrador | `admin` | `admin@navajaazul.com` | `Admin2026*` |
| Administrador | `gerente` | `gerente@navajaazul.com` | `Gerente2026*` |
| Cliente | `juanperez` | `juan@correo.com` | `Juan2026*` |
| Cliente | `luisgomez` | `luis@correo.com` | `Luis2026*` |
| Cliente | `mateorios` | `mateo@correo.com` | `Mateo2026*` |

> 💡 El inicio de sesión se hace con el **correo** y la contraseña (el "usuario" es el nombre que se muestra en la aplicación). Todas las contraseñas tienen mínimo 8 caracteres y en la base de datos se guardan **cifradas**, nunca en texto plano.

### Qué probar

1. **Panel administrativo:** en *Iniciar sesión* elige **Administrador** (el botón se pinta de rojo) y entra con `admin@navajaazul.com`. Debe abrirse el panel administrativo.
2. **Panel de cliente:** cierra sesión, elige **Cliente** (botón azul) y entra con `juan@correo.com`. Debe abrirse el panel de cliente.
3. **Roles separados:** con `juan@correo.com` elige **Administrador**. Debe rechazarlo con "Credenciales de administrador incorrectas."
4. **Registro solo para clientes:** en *Crear cuenta* regístrate con un correo nuevo y una contraseña de 8 o más caracteres. No existe opción de crear administradores. Luego inicia sesión con esa cuenta.
5. **Paneles protegidos:** sin sesión iniciada, pulsa *Entrar como cliente* o *Entrar como administrador* en la portada. No abre el panel: te lleva al inicio de sesión.
6. **Validación:** prueba una contraseña de menos de 8 caracteres y verás el mensaje de error en el formulario.
7. **Extras:** el botón de la luna activa el **modo oscuro**, y la página se adapta al celular (menú lateral).

---

## ✨ Características

- 🎨 **Tema claro y oscuro** (se recuerda la elección y respeta la preferencia del sistema).
- 👥 **Dos roles:** `cliente` y `admin`, cada uno con su panel.
- 🔐 **Inicio de sesión** con selector de rol (el botón coloreado indica el rol activo), recuperación de cuenta y **registro solo para clientes**.
- 🛡️ **Paneles protegidos:** si no hay sesión, al intentar entrar a un panel se redirige al inicio de sesión.
- 📱 **Diseño responsive** con menú lateral en móvil.
- ♿ **Accesibilidad:** enlace para saltar al contenido, etiquetas y mensajes de error asociados a cada campo, foco gestionado al cambiar de vista, `aria-*` en menús y botones.
- 📲 **PWA instalable** (botón "Instalar app").
- 🔎 **SEO:** metadatos, Open Graph, datos estructurados (`BarberShop`), `robots.txt` y `sitemap.xml`.

---

## 🏗️ Cómo funciona el despliegue

La aplicación está dividida en tres servicios:

```mermaid
flowchart LR
    U["🧑 Navegador"] -->|"página (HTML, JS, CSS)"| V["▲ Vercel<br/>React + Vite"]
    U -->|"/api/*"| V
    V -->|"rewrite /api/* → Render"| R["🟢 Render<br/>Node + Express"]
    R -->|"consultas SQL"| N[("🐘 Neon<br/>PostgreSQL")]
```

1. **Vercel** sirve el frontend (archivos estáticos generados con `vite build`).
2. **Render** ejecuta la API de Node + Express.
3. **Neon** guarda los usuarios en PostgreSQL.

### ¿Por qué el frontend llama a `/api` y no directamente a Render?

El archivo [`frontend/vercel.json`](frontend/vercel.json) contiene una regla de reescritura (*rewrite*): toda petición a `https://t3-react-seven.vercel.app/api/...` la reenvía Vercel a `https://t3-react-1.onrender.com/api/...`.

Gracias a eso, para el navegador **todo es un único dominio**, y se consiguen dos cosas:

- La **cookie de sesión** (`httpOnly`) funciona en todos los navegadores. Si el navegador hablara directo con otro dominio (Render), Safari y Chrome en incógnito bloquearían esa cookie por ser de terceros.
- No hace falta configurar **CORS**.

### ¿Por qué al abrir el enlace del backend sale `Cannot GET /`?

Es **normal y esperado**. El servicio de Render es **solo una API**: no tiene páginas web, y no existe ninguna ruta en `/`. Todas las rutas viven bajo `/api`. Por eso:

| Abres… | Resultado |
|---|---|
| `https://t3-react-1.onrender.com/` | `Cannot GET /` (no hay página en la raíz) |
| `https://t3-react-1.onrender.com/api/health` | `{"status":"ok"}` ✅ la API y la base de datos responden |
| `https://t3-react-1.onrender.com/api/auth/me` | `{"user":null}` (no hay sesión iniciada en esa pestaña) |

La interfaz que usa el público está en el enlace de **Vercel**.

> Nota: si Express encuentra la carpeta `frontend/dist` junto al backend (por ejemplo en un despliegue todo-en-uno), también sirve la página compilada. En el despliegue actual de Render no existe esa carpeta, por eso la raíz no muestra nada.

---

## 🧰 Tecnologías

### Frontend (`frontend/`)

| Tecnología | Uso |
|---|---|
| **React 19** | Interfaz (componentes, estado, carga diferida con `lazy`/`Suspense`) |
| **Vite 8** | Servidor de desarrollo y compilación |
| **Material UI (MUI) 9** + Emotion | Componentes, tema claro/oscuro y estilos con `sx` (sin archivos CSS) |
| **@mui/icons-material** | Iconos |
| **vite-plugin-pwa** | Manifest, service worker e instalación como app |
| **@fontsource-variable** (Figtree, Bricolage Grotesque) | Fuentes alojadas en el propio proyecto (mejor rendimiento) |
| **oxlint** | Análisis estático del código (`npm run lint`) |

### Backend (`backend/`)

| Tecnología | Uso |
|---|---|
| **Node.js ≥ 22** + **Express 5** | Servidor y rutas de la API |
| **pg** | Conexión a PostgreSQL (consultas parametrizadas) |
| **bcryptjs** | Cifrado de contraseñas (hash con costo 12) |
| **jsonwebtoken** | Token de sesión (JWT) |
| **cookie-parser** | Lectura de la cookie de sesión |
| **zod** | Validación de datos de entrada y de variables de entorno |
| **helmet** | Cabeceras de seguridad (CSP, etc.) |
| **express-rate-limit** | Límite de intentos en login, registro y recuperación |
| **compression** | Compresión gzip de las respuestas |
| **cors** | Solo se activa si se define `CLIENT_ORIGIN` |
| **dotenv** / **cross-env** | Variables de entorno y scripts multiplataforma |

### Base de datos y despliegue

| Servicio | Uso |
|---|---|
| **Neon** | PostgreSQL gestionado (se usa la cadena de conexión con `-pooler`) |
| **Render** | Hospedaje de la API |
| **Vercel** | Hospedaje del frontend y reescritura de `/api` |
| **GitHub** | Control de versiones |

---

## 📁 Estructura del proyecto

```
t3_react/
├── backend/
│   ├── .env.example            # Plantilla de variables de entorno
│   ├── package.json
│   └── src/
│       ├── index.js            # Arranque del servidor y cierre ordenado
│       ├── app.js              # Express: seguridad, middlewares, rutas
│       ├── config/
│       │   └── env.js          # Lee y valida las variables de entorno
│       ├── db/
│       │   ├── pool.js         # Conexión a Neon (pool de pg)
│       │   ├── schema.sql      # Definición de la tabla users
│       │   ├── migrate.js      # Crea las tablas
│       │   └── seed.js         # Crea los usuarios iniciales
│       ├── middleware/
│       │   ├── auth.js         # requireAuth / requireRole + cookie de sesión
│       │   ├── validate.js     # Validación de req.body con zod
│       │   └── errors.js       # 404 de la API y manejo de errores
│       └── routes/
│           ├── auth.js         # login, register, logout, me, recover
│           └── panels.js       # Rutas de ejemplo protegidas por rol
│
├── frontend/
│   ├── index.html              # SEO, datos estructurados y tema inicial
│   ├── package.json
│   ├── vite.config.js          # Proxy de /api en desarrollo + PWA
│   ├── vercel.json             # Rewrite de /api hacia Render + caché
│   ├── public/
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   ├── pwa-192x192.png
│   │   └── pwa-512x512.png
│   └── src/
│       ├── main.jsx            # Punto de entrada (fuentes + React)
│       ├── App.jsx             # Tema, sesión, navegación y protección de paneles
│       └── feature/landing/
│           ├── auth/
│           │   ├── LoginForm.jsx
│           │   ├── RecoverForm.jsx
│           │   └── RegisterForm.jsx
│           └── components/
│               ├── Navbar.jsx      # Barra superior, menú móvil, tema, instalar app
│               ├── Home.jsx        # Portada, servicios, barberos, opiniones, accesos
│               ├── Panel.jsx       # Panel de cliente y panel administrativo
│               └── RoleSwitch.jsx  # Botones Cliente / Administrador
│
└── README.md
```

---

## 🔌 API

Base: `https://t3-react-1.onrender.com/api` (desde la web se usa simplemente `/api`).

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| `GET` | `/health` | Público | Comprueba el servidor y la conexión a la base de datos |
| `POST` | `/auth/login` | Público | Inicia sesión. Body: `email`, `password`, `role` (`user` o `admin`) |
| `POST` | `/auth/register` | Público | Crea un **cliente** (el rol lo fija el servidor). Body: `username`, `email`, `password` |
| `POST` | `/auth/logout` | Público | Cierra la sesión (borra la cookie) |
| `GET` | `/auth/me` | Público | Devuelve el usuario de la sesión o `{ "user": null }` |
| `POST` | `/auth/recover` | Público | Recuperación de cuenta (respuesta genérica, aún no envía correo) |
| `GET` | `/user/summary` | Rol `user` | Ejemplo de ruta protegida para clientes |
| `GET` | `/admin/summary` | Rol `admin` | Ejemplo de ruta protegida para administradores |

### Modelo de datos

```sql
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username      VARCHAR(60)  NOT NULL,
  email         VARCHAR(254) NOT NULL UNIQUE CHECK (email = lower(email)),
  password_hash TEXT         NOT NULL,
  role          VARCHAR(10)  NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);
```

> En la base de datos, el rol `user` corresponde al **cliente** y `admin` al **administrador**.

---

## 🔒 Seguridad

- Contraseñas de **mínimo 8 y máximo 72 caracteres** (validado en el frontend y en el servidor), guardadas **cifradas con bcrypt**.
- Sesión con **JWT en una cookie `httpOnly`**, `SameSite=Lax` y `Secure` en producción (JavaScript del navegador no puede leerla).
- El registro **nunca** acepta un rol: siempre crea clientes. Los administradores se crean solo con el script de datos iniciales.
- Mensaje de error idéntico si falla el correo, la contraseña o el rol elegido (no revela si un correo existe) y comparación con hash de relleno para igualar tiempos.
- **Límite de intentos:** 10 inicios de sesión fallidos cada 15 min, 20 registros por hora y 10 recuperaciones por hora.
- Consultas parametrizadas (sin concatenar SQL), validación con `zod`, `helmet`, tamaño máximo de petición de 10 kb y errores sin detalles internos en producción.
- Variables de entorno validadas al arrancar: si falta una, el servidor no inicia.

---

## 🚀 Ejecutar en local

**Requisitos:** Node.js 22.12 o superior y una base de datos PostgreSQL (por ejemplo, un proyecto gratuito en [Neon](https://neon.tech)).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # En PowerShell: Copy-Item .env.example .env
```

Completa `backend/.env` (ver tabla siguiente), luego:

```bash
npm run db:setup            # crea la tabla y los usuarios iniciales
npm run dev                 # http://localhost:4000
```

Comprueba que funciona abriendo http://localhost:4000/api/health.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

En desarrollo, Vite redirige `/api` a `http://localhost:4000` (configurado en `vite.config.js`).

### Variables de entorno (`backend/.env`)

| Variable | Obligatoria | Descripción |
|---|---|---|
| `DATABASE_URL` | ✅ | Cadena de conexión de Neon (host con `-pooler`) |
| `JWT_SECRET` | ✅ | Texto aleatorio de 32+ caracteres para firmar las sesiones |
| `PORT` | No | Puerto del servidor (por defecto `4000`) |
| `SESSION_HOURS` | No | Duración de la sesión en horas (por defecto `8`) |
| `CLIENT_ORIGIN` | No | Solo si el frontend usa otro dominio y se quiere CORS |
| `SEED_ADMIN_PASSWORD` | No | Contraseña de los administradores iniciales |
| `SEED_USER_PASSWORD` | No | Contraseña de los clientes iniciales |

Para generar un `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

> 🚫 **Nunca subas `backend/.env` a Git.** Ya está en `.gitignore`.

### Scripts

| Carpeta | Comando | Qué hace |
|---|---|---|
| `backend` | `npm run dev` | Servidor con recarga automática |
| `backend` | `npm start` | Servidor en modo producción |
| `backend` | `npm run db:migrate` | Crea las tablas |
| `backend` | `npm run db:seed` | Crea o actualiza los usuarios iniciales |
| `backend` | `npm run db:setup` | Ejecuta `db:migrate` y `db:seed` |
| `frontend` | `npm run dev` | Servidor de desarrollo |
| `frontend` | `npm run build` | Compila para producción en `dist/` |
| `frontend` | `npm run preview` | Sirve la versión compilada |
| `frontend` | `npm run lint` | Revisa el código con oxlint |

---

## 👤 Usuarios de prueba

Los usuarios iniciales (tabla en la **[Guía de prueba](#-guía-de-prueba-para-el-profesor)**) se crean con `npm run db:seed`, definidos en `backend/src/db/seed.js`.

> ⚠️ **Solo para pruebas y demostración.** Estas contraseñas son públicas porque están en el repositorio. Si la aplicación se usa de verdad, define `SEED_ADMIN_PASSWORD` y `SEED_USER_PASSWORD` y vuelve a ejecutar `npm run db:seed` para reemplazarlas.

---

## ☁️ Guía de despliegue

### 1. Base de datos (Neon)
1. Crea un proyecto en [neon.tech](https://neon.tech).
2. Copia la cadena de conexión con `-pooler` (en la pestaña **Connect**).
3. Con ella en `backend/.env`, ejecuta `npm run db:setup` una vez.

### 2. Backend (Render)
1. **New → Web Service** y conecta el repositorio.
2. Configuración recomendada: **Root Directory** `backend`, **Build Command** `npm install`, **Start Command** `npm start`.
3. En **Environment** agrega `DATABASE_URL` y `JWT_SECRET`.
4. (Opcional) **Health Check Path:** `/api/health`.

### 3. Frontend (Vercel)
1. **Add New → Project** e importa el repositorio.
2. **Root Directory:** `frontend`. Framework: Vite. Build: `npm run build`. Output: `dist`.
3. No requiere variables de entorno: [`vercel.json`](frontend/vercel.json) ya redirige `/api` hacia Render.

Cada `git push` a la rama `main` vuelve a desplegar automáticamente en Render y en Vercel.

---

## 📌 Pendientes y limitaciones

- La **recuperación de cuenta** responde con un mensaje genérico, pero todavía **no envía correos** (falta conectar un servicio como Resend).
- Los datos de los paneles (citas, agenda, estadísticas) son **de ejemplo**; las rutas `/api/user/summary` y `/api/admin/summary` están listas para crecer con citas y barberos reales.
- El plan gratuito de Render **duerme el servidor** (ver aviso al inicio).
- El límite de intentos se cuenta por IP; detrás de Vercel y Render la IP que ve el backend puede ser la del proxy, por lo que varios usuarios podrían compartir el límite.

---

<div align="center">

Hecho por [@alejacantero](https://github.com/alejacantero) · Navaja Azul ✂️

</div>
