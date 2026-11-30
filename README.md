# Construcciones La Plata S.A. — Sitio web

Sitio institucional de **Construcciones La Plata S.A. (CLP)**: empresa constructora con más de 45 años de trayectoria. Es un sitio estático, bilingüe (español / inglés), prerenderizado en el build y pensado para publicarse en un hosting con cPanel.

## Stack tecnológico

- [React](https://react.dev/) 19 + [Vite](https://vite.dev/)
- [React Router v7](https://reactrouter.com/) (modo framework, prerender estático, `ssr: false`)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) para i18n (`messages/es.json`, `messages/en.json`)
- [Web3Forms](https://web3forms.com/) para el formulario de contacto (POST nativo, sin backend propio)
- TypeScript, ESLint, Prettier, Vitest, Husky + commitlint

## Requisitos previos

- **Node.js 22 o superior** (`engines` en `package.json`)
- **pnpm 11** (versión fijada en `packageManager`; con [Corepack](https://nodejs.org/api/corepack.html): `corepack enable`)

## Instalación y desarrollo local

```bash
git clone <URL-del-repositorio>
cd clpsa-web
pnpm install
```

### Configurar el `.env`

El proyecto lee su configuración de variables `VITE_*` (quedan incrustadas en el HTML en el build, por eso **nunca** van secretos reales). El archivo `.env` está en `.gitignore`: no se sube al repositorio. Usá `.env.example` como base:

```bash
cp .env.example .env
```

| Variable               | Descripción                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`        | URL pública del sitio, sin barra final (`https://clp.com.ar`). Local: `http://localhost:5173`. |
| `VITE_WEB3FORMS_KEY`   | Access key pública de Web3Forms. Se limita al dominio registrado en su panel.                  |
| `VITE_CONTACT_EMAIL`   | Email público de contacto. Vacío = se muestra `[EMAIL]` sin enlace.                            |
| `VITE_WHATSAPP_NUMBER` | WhatsApp en formato internacional sin `+` (ej. `5491100000000`). Vacío = se oculta el botón.   |
| `VITE_CONTACT_PHONE`   | Teléfono visible en la barra superior y el footer. Vacío = `[TELÉFONO]`.                       |
| `VITE_INSTAGRAM_URL`   | URL completa de Instagram. Vacío = ícono apagado.                                              |

### Correr el proyecto

```bash
pnpm dev
```

Abre en <http://localhost:5173>.

## Scripts disponibles

| Script              | Qué hace                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `pnpm dev`          | Servidor de desarrollo con recarga en caliente.                                                                    |
| `pnpm build`        | Build de producción: prerenderiza las páginas, genera `sitemap.xml` y `robots.txt`, y agrega los hashes de la CSP. |
| `pnpm preview`      | Sirve localmente el build para probarlo.                                                                           |
| `pnpm typecheck`    | Genera los tipos de React Router y corre `tsc --noEmit`.                                                           |
| `pnpm lint`         | Revisa el código con ESLint (`lint:fix` corrige lo automático).                                                    |
| `pnpm format`       | Formatea con Prettier (`format:check` solo verifica).                                                              |
| `pnpm test`         | Corre los tests con Vitest (`test:watch` en modo interactivo, `test:coverage` con cobertura).                      |
| `pnpm i18n:compile` | Compila los mensajes de Paraglide.                                                                                 |
| `pnpm lighthouse`   | Hace el build y corre Lighthouse CI.                                                                               |

Los hooks de Husky validan los commits (formato [Conventional Commits](https://www.conventionalcommits.org/)) antes de aceptarlos.

## Despliegue (cPanel)

1. **Compilar para producción** con la URL real del sitio:

   ```bash
   VITE_SITE_URL=https://clp.com.ar pnpm build
   ```

   Asegurate de tener `VITE_WEB3FORMS_KEY` y los datos de contacto en el `.env` (o definidos en el comando) antes de compilar: se incrustan en el build.

2. **Resultado:** los archivos estáticos quedan en `build/client/` (HTML por idioma, assets con hash, `sitemap.xml`, `robots.txt`).

3. **Copiar el `.htaccess`:** el build **no** lo copia. Tomá el `.htaccess` de la raíz del proyecto (reglas de seguridad, caché, CSP y redirecciones) y subilo junto con el contenido de `build/client/`. Es un archivo oculto: activá "mostrar archivos ocultos" en el administrador de archivos.

4. **Subir a cPanel:** en el Administrador de archivos, entrá a `public_html/` (o a la carpeta del dominio), subí el contenido de `build/client/` (no la carpeta en sí) más el `.htaccess`. Podés comprimirlo en un `.zip`, subirlo y extraerlo ahí.

5. **Verificar:** abrí el sitio, probá ambos idiomas, enviá un mensaje de prueba desde el formulario y revisá que el dominio coincida con el registrado en Web3Forms.

> El `.htaccess` tiene HSTS y la redirección a HTTPS comentados. Activalos recién cuando HTTPS esté probado (empezar con `max-age=300` y subirlo de a poco).

## Estructura del proyecto

```text
.
├── app/
│   ├── components/      # layout, secciones y UI reutilizable
│   ├── lib/             # datos (obras, clientes, antecedentes), env, CSP, SEO, i18n
│   ├── routes/          # páginas (inicio, empresa, servicios, obras, contacto, gracias)
│   ├── paraglide/       # mensajes compilados (generado)
│   ├── routes.ts        # definición de rutas
│   ├── root.tsx         # documento raíz
│   └── app.css          # estilos globales y tokens de Tailwind
├── messages/            # textos de i18n (es.json, en.json)
├── public/              # imágenes, favicon, manifest (se copian tal cual al build)
├── scripts/             # post-build: SEO (sitemap/robots), hashes CSP, compilación i18n
├── .htaccess            # configuración de Apache para el hosting
├── .env.example         # plantilla de variables de entorno
└── react-router.config.ts
```
