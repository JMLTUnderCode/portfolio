# DEVELOPER_GUIDE.md

Guía técnica del portafolio. Para los hechos resumidos del proyecto consulta `CONTEXTO.md`; para el comportamiento del agente, `AGENTS.md`.

## 1. Requisitos

- Node.js `>=22.22.2` (`jsdom@31` ya no admite Node 20).
- pnpm `12.23.0`.
- Chromium de Playwright para E2E:

```bash
pnpm exec playwright install --with-deps chromium
```

## 2. Instalación y uso

```bash
git clone https://github.com/JMLTUnderCode/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

El sitio se sirve en [http://localhost:5173/portfolio/](http://localhost:5173/portfolio/). El build de producción se revisa con:

```bash
pnpm build
pnpm preview
```

La aplicación usa `base: '/portfolio/'`; cualquier ruta propia debe respetar ese prefijo.

## 3. Scripts

| Comando                  | Propósito                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| `pnpm install`           | Instala las dependencias de la raíz según `pnpm-lock.yaml` (CI y `validate` usan `--frozen-lockfile`). |
| `pnpm dev`               | Inicia el servidor de desarrollo de Vite.                                                             |
| `pnpm build`             | Verifica TypeScript y genera el build de producción.                                                  |
| `pnpm preview`           | Sirve localmente el build de producción.                                                              |
| `pnpm run lint`          | Ejecuta solo el lint de Biome sobre `src` y `vite.config.ts` (atajo local; el CI usa `pnpm run check`). |
| `pnpm run check`         | Valida formato y lint sin modificar archivos.                                                         |
| `pnpm run check:fix`     | Aplica las correcciones automáticas de Biome.                                                         |
| `pnpm run typecheck`     | Verifica TypeScript de la aplicación y de los tests E2E.                                              |
| `pnpm run typecheck:e2e` | Verifica únicamente los tests E2E.                                                                    |
| `pnpm run test`          | Ejecuta los tests unitarios y de integración con Vitest.                                              |
| `pnpm run test:watch`    | Ejecuta Vitest en modo interactivo.                                                                   |
| `pnpm run test:coverage` | Ejecuta los tests y genera el reporte de cobertura.                                                   |
| `pnpm run test:e2e`      | Ejecuta Playwright con el preview automático.                                                         |
| `pnpm run validate`      | Ejecuta el pipeline completo de validación por fases.                                                 |

## 4. Estructura del proyecto

```text
src/
  pages/                  About, Resume, GitHub_Metrics y Projects
  components/             Header, Navbar, Avatar3D y componentes de cada página
  components/animation/   Animaciones de entrada
  data/                   Datos tipados de proyectos, habilidades, experiencia y métricas
  i18n/                   Contexto de idioma y diccionarios ES/EN
  styles/                 CSS personalizado
  test/                   Configuración y mocks compartidos de Vitest
tests/e2e/                Suite E2E de Playwright y Page Objects
scripts/validate.mjs      Pipeline centralizado de validación
.github/workflows/        Pipelines de despliegue y validación en PR
public/assets/            Imágenes, modelos 3D, iconos y recursos estáticos
agent-skills-installer/   Herramienta auxiliar de desarrollo (proyecto aparte)
```

Archivos de configuración: `package.json`, `pnpm-workspace.yaml`, `vite.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `tsconfig*.json` y `biome.json`.

## 5. Arquitectura de la aplicación

- **Rutas.** `HashRouter` en `src/App.tsx` para compatibilidad con GitHub Pages; las rutas son `#/about`, `#/resume`, `#/github_metrics` y `#/projects`.
- **Datos desacoplados.** El contenido vive en `src/data/` y los tipos en `src/types.d.ts`. Cada entrada mantiene su versión en español e inglés (`title`/`titleEn`, `description`/`descriptionEn`, etc.).
- **Idioma.** `src/i18n/` expone `useLanguage()` y los diccionarios `locales/es.ts` y `locales/en.ts`; la clave de `localStorage` es `portfolio:lang`.
- **Recursos públicos.** `src/constants.ts` exporta `BASE_URL` (`import.meta.env.BASE_URL`) y el catálogo de categorías (`CATEGORIES`, `CATEGORY_LABELS` y `getCategoryLabel`); prefija con `BASE_URL` cualquier ruta a `public/`.
- **Proyectos y métricas.** `FilterProjects` muestra el orden de categorías y el conteo de proyectos por categoría; `ProjectsList` filtra por todas las categorías de cada proyecto y muestra solo la principal en la tarjeta. `ProjectModal` presenta los chips de categorías, la descripción, los badges de stack, el estado, la fecha y los enlaces opcionales. En pantallas bajas la modal se limita al alto visible y su contenido interno se desplaza; la equis y los adornos quedan fijos. `GitHub_Metrics` abre cada tarjeta en `Modal` y usa carga diferida de imágenes.
- **Avatar 3D.** `Header` carga `components/animation/Avatar3D` con `React.lazy` y `Suspense`, usando el modelo GLB de `public/assets/images/avatar.glb`.

## 6. Convenciones

- TypeScript estricto: `strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` y `erasableSyntaxOnly`.
- Biome como linter y formateador: 4 espacios, `lineWidth` 100, comillas simples, punto y coma y `trailingCommas: es5`.
- Estilos en CSS plano dentro de `src/styles/`.
- Identificadores y nombres de archivo en inglés; textos, comentarios y documentos en español.
- Finales de línea LF mediante `.gitattributes` (`* text=auto eol=lf`) y `.editorconfig`. Si una herramienta guarda CRLF, normaliza antes de commitear; `git add --renormalize .` vuelve a aplicar la política.
- En E2E no uses `waitForTimeout()` ni rutas o puertos hardcodeados: centraliza la navegación en Page Objects con rutas Hash y el `baseURL` de Playwright.

## 7. Validación

`pnpm run validate` ejecuta las fases en orden y se detiene en el primer fallo. Cada fase anuncia el comando que la ejecuta mediante `Cmd:`. Cuando una fase pasa, la salida se filtra: solo se imprimen líneas con avisos, advertencias, errores, fallos o deprecaciones, así que no aparecen los casos aprobados. Si una fase falla, se imprime el detalle completo de esa fase.

| Fase | Comando                                       | Propósito                                        |
| ---- | --------------------------------------------- | ------------------------------------------------ |
| 1    | `pnpm install --frozen-lockfile`              | Instalar dependencias con el lockfile congelado. |
| 2    | `pnpm run check:fix` o `pnpm run check` en CI | Validar formato y lint con Biome.                |
| 3    | `pnpm run typecheck`                          | Verificar TypeScript de la app y de E2E.         |
| 4    | `pnpm run test:coverage`                      | Ejecutar tests unitarios con cobertura.          |
| 5    | `pnpm run build`                              | Generar el build de producción.                  |
| 6    | `pnpm run test:e2e`                           | Ejecutar la suite E2E con Playwright.            |

Cobertura mínima: 70 % líneas, 70 % funciones, 60 % ramas y 70 % sentencias. Vitest excluye `node_modules`, `dist`, `coverage`, `tests/e2e` y `agent-skills-installer`.

Los tests E2E usan un worker para reducir carga local y levantan un preview en `http://localhost:4173/portfolio/`. Los proyectos `desktop` (Chrome 1920×1080) y `mobile` (Pixel 5, marcados con `@mobile`) comparten la misma suite. Los reportes se generan en `playwright-report/` y los fallos en `test-results/`; ambos directorios, junto con `coverage/`, están ignorados por Git.

## 8. Integración continua

- **`.github/workflows/deploy.yml`** — en cada push a `main`: prepara pnpm y Node 22 con caché, instala con `--frozen-lockfile`, ejecuta `pnpm run build` y publica `dist/` en GitHub Pages con `peaceiris/actions-gh-pages@v4` usando `GITHUB_TOKEN`.
- **`.github/workflows/checks_and_testings.yml`** — en cada `pull_request`: agrupa los runs de la misma rama con `concurrency` (un push nuevo cancela el anterior), usa `timeout-minutes: 15` y corre dentro de `mcr.microsoft.com/playwright:v1.65.1-noble`, que ya trae Chromium y sus dependencias. Prepara pnpm y Node 22 con caché, instala con `--frozen-lockfile`, verifica el navegador y ejecuta `pnpm run validate`. Solo cuando la validación falla publica `playwright-report/` como artefacto.

La etiqueta de la imagen de Playwright debe coincidir con la versión de `@playwright/test` (`1.65.1`). Ambos workflows operan únicamente sobre el portafolio: no instalan ni ejecutan `agent-skills-installer/`.

## 9. Despliegue

El portafolio se publica en `https://jmltundercode.github.io/portfolio/` desde la rama `gh-pages` que genera el workflow. Por eso:

- `vite.config.ts` fija `base: '/portfolio/'`.
- La navegación usa `HashRouter` para que las rutas funcionen sobre archivos estáticos.
- Los recursos de `public/` se referencian con `BASE_URL`, nunca con rutas absolutas.

El sitio de la carta de presentación es un repositorio aparte y vive en la raíz del dominio.

## 10. Herramienta auxiliar: `agent-skills-installer`

`agent-skills-installer/` es una CLI que instala skills de agente desde `JMLTUnderCode/skills-hub` en las carpetas de skills de cada agente (Claude Code, OpenCode, Gemini CLI, Cursor, Copilot, Codex, Windsurf, Antigravity, Codebuff, entre otros). Sirve para potenciar el desarrollo con recetas reutilizables; no es parte del portafolio.

Vive versionada en su propia carpeta y mantiene su propio ecosistema: `package.json`, lockfile, configuración de Biome y tests. El portafolio no la consume ni la procesa:

- No es una dependencia del portafolio ni interviene en su build, sus scripts, su configuración ni sus validaciones. Biome y Vitest la excluyen porque queda fuera del código de la aplicación.
- No se menciona en `README.md`, `AGENTS.md` ni `CONTEXTO.md`: esta guía es el único punto de entrada para ella.

Se instala, se ejecuta y se valida desde su propia carpeta:

```bash
cd agent-skills-installer
pnpm install
pnpm run setup
```

La CLI admite los alcances `global`, `local` o `both` (recomendado: `global`) y su documentación completa, con opciones y mantenimiento, está en `agent-skills-installer/SKILLS_INSTALLER.md`. Si no vas a instalar ni mantener skills, puedes ignorar la carpeta por completo.

## 11. Solución de problemas

- **Rutas rotas en producción**: confirma que la ruta use el `BASE_URL` y que la navegación pase por `HashRouter`.
- **E2E no arranca**: libera el puerto 4173 y ejecuta `pnpm exec playwright install chromium`; el `webServer` tiene `reuseExistingServer` fuera de CI.
- **Falla la cobertura**: revisa los umbrales de `vitest.config.ts` (70/70/60/70) antes de añadir código sin tests.
- **Biome marca archivos que no esperabas**: el `check` de la raíz cubre `src`, `tests`, `scripts` y los archivos de configuración; `agent-skills-installer/` se valida aparte desde su carpeta.
