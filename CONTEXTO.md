# CONTEXTO.md

Describe el contexto del repositorio. Es agnóstico al agente.

## Resumen del proyecto

- Nombre: `my-portfolio` (repositorio `portfolio`)
- Propósito: Portafolio web profesional de Junior M. Lara T. (`@JMLTUnderCode`), publicado en `https://jmltundercode.github.io/portfolio/`. Se complementará con una página principal de tarjetas de presentación y contacto centralizado en `https://jmltundercode.github.io/`.
- Estado: Activo en producción (despliegue automático a GitHub Pages desde `main`).

## Stack y tooling

- Lenguaje(s): TypeScript (`~5.8.3`), CSS3 y HTML5.
- Runtime / versión: Node.js 22 en CI (`.github/workflows/deploy.yml` y `.github/workflows/checks_and_testings.yml`) y `>= 22.22.2` (`package.json`), mínimo que exige `jsdom@31`.
- Gestor de paquetes: `pnpm@12.23.0` (`pnpm-lock.yaml`).
- Frameworks / librerías clave: React 19.1, React Router DOM 7.7 (`HashRouter`), Vite 7.0, `@react-three/fiber`, `@react-three/drei`, `three` (`Avatar3D`), `framer-motion`, `animate.css`, `ldrs`, `react-icons`, `lucide-react`, `react-circular-menu`, Vitest, Testing Library y Playwright.
- Finales de línea: LF en archivos de texto mediante `.gitattributes` y `.editorconfig`; los binarios no se convierten.

## Estructura relevante

- Directorios principales:
  - `src/`: código fuente de la aplicación (`pages/`, `components/`, `components/animation/`, `data/`, `styles/`, `assets/`).
  - `public/assets/`: recursos estáticos servidos públicamente (`icons/`, `images/`, `logo/`, `images/avatar.glb`).
  - `.github/workflows/`: pipelines de despliegue y validación en PR.
  - `src/test/`: configuración y mocks compartidos de Vitest.
  - `tests/e2e/`: suite E2E de Playwright con Page Objects en `tests/e2e/pages/`.
  - `scripts/validate.mjs`: pipeline centralizado de validación por fases.
  - `.gitattributes` y `.editorconfig`: política de finales de línea LF y formato base del editor.
- Entrypoints: `index.html`, `src/main.tsx`, `src/App.tsx`.
- Archivos de configuración: `package.json`, `pnpm-workspace.yaml`, `vite.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.e2e.json`, `biome.json`.

## Comandos de verificación

- Instalación (raíz): `pnpm install` respeta el lockfile sin congelarlo; CI y la fase 1 de `pnpm run validate` usan `pnpm install --frozen-lockfile`.
- Desarrollo y preview: `pnpm dev` / `pnpm preview`
- Lint / Check (raíz): `pnpm run lint` aplica solo las reglas de lint de Biome sobre `src` y `vite.config.ts`; `pnpm run check` y `pnpm run check:fix` cubren lint y formato sobre `src`, `tests`, `scripts` y los archivos de configuración de la raíz.
- Typecheck: `pnpm run typecheck` (app + E2E), `pnpm run typecheck:e2e` (solo E2E); `tsc -b` también se ejecuta en `pnpm run build`
- Tests unitarios: `pnpm run test`, `pnpm run test:watch` y `pnpm run test:coverage` (Vitest)
- Tests E2E: `pnpm run test:e2e` (Playwright levanta un preview en `http://localhost:4173/portfolio/` con 1 worker)
- Build: `pnpm run build`
- Pipeline completo: `pnpm run validate` ejecuta `pnpm install --frozen-lockfile`, `pnpm run check:fix` (o `check` en CI), `pnpm run typecheck`, `pnpm run test:coverage`, `pnpm run build` y `pnpm run test:e2e`
- Salida de `pnpm run validate`: muestra el comando de cada fase y, cuando la fase pasa, imprime solo las líneas con avisos, advertencias, errores, fallos o deprecaciones; si falla, imprime la salida completa de esa fase.

## Integración continua

- `.github/workflows/deploy.yml`: se dispara en cada push a `main`; prepara pnpm y Node.js 22 con caché, instala con `--frozen-lockfile`, ejecuta `pnpm run build` y publica `dist/` en GitHub Pages con `peaceiris/actions-gh-pages@v4` usando `GITHUB_TOKEN`.
- `.github/workflows/checks_and_testings.yml`: se dispara en cada `pull_request`; los runs de la misma rama se agrupan con `concurrency` (un push nuevo cancela el anterior) y el job tiene `timeout-minutes: 15`. Corre dentro de `mcr.microsoft.com/playwright:v1.65.1-noble`, que ya trae Chromium y sus dependencias del sistema, así que no hay `apt` por run; la etiqueta debe coincidir con la versión de `@playwright/test`. Prepara pnpm y Node.js 22 con caché, instala con `--frozen-lockfile`, verifica que el navegador siga disponible y ejecuta `pnpm run validate`. Solo cuando la validación falla publica `playwright-report/` como artefacto.

## Convenciones del proyecto

- Estilo de código: TypeScript estricto (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`); Biome (`biome.json`) como linter y formateador; estilos en CSS plano (`src/styles/`).
- Convenciones de nombres: identificadores y nombres de archivos de código en inglés; respuestas, documentación, comentarios y commits en español (según `AGENTS.md`).
- Finales de línea: LF en todo el texto, impuesto por `.gitattributes` (`* text=auto eol=lf`) y `.editorconfig`. El índice y el working tree están normalizados a LF; `core.autocrlf=true` no altera el resultado porque `eol=lf` tiene prioridad en el checkout, y los binarios no se convierten. Si una herramienta externa guarda un archivo con CRLF, se normaliza antes de commitear; `git add --renormalize .` vuelve a aplicar la política al índice.
- Patrones a seguir: prefijar rutas dinámicas a `public/` con `BASE_URL` (`src/constants.ts`); mantener datos desacoplados y tipados en `src/data/` y `src/types.d.ts`; declarar las categorías en `src/constants.ts` (`CATEGORIES`, `CATEGORY_LABELS` y `getCategoryLabel`); dar a cada proyecto `categories` (la primera es la principal de la tarjeta) y `stack` (badges de la modal); usar `HashRouter` en `src/App.tsx`; centralizar la navegación E2E en Page Objects con rutas Hash (`#/...`) y `baseURL` de Playwright.
- Anti-patrones a evitar: hardcodear puertos o rutas absolutas en tests (rompe cuando cambia el servidor o el `base`); usar `waitForTimeout()` en E2E.

## Restricciones y notas operativas

- Servicios externos / credenciales: despliegue mediante `GITHUB_TOKEN` en GitHub Actions (`.github/workflows/deploy.yml`).
- Limitaciones conocidas: el script `pnpm run lint` no se invoca en CI; la validación de PR lo cubre mediante `pnpm run validate`, cuya segunda fase ejecuta `pnpm run check` sin escritura y aplica las reglas de lint y formato de Biome sobre un conjunto de archivos más amplio. `coverage/`, `playwright-report/` y `test-results/` están ignorados por Git.
- Decisiones técnicas importantes: el portafolio se sirve bajo `/portfolio/` en GitHub Pages (`vite.config.ts`), usando `HashRouter` para compatibilidad con rutas estáticas.
