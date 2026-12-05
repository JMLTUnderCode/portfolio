<div align="center">

# Portafolio

**Junior Miguel Lara Torres**

**Software Developer | Automations** · Ingeniería en Computación · Universidad Simón Bolívar

[![Portafolio](https://img.shields.io/badge/Portafolio-jmltundercode.github.io%2Fportfolio-61DAFB?logo=react&logoColor=white&style=for-the-badge)](https://jmltundercode.github.io/portfolio/)
[![Carta](https://img.shields.io/badge/Carta-jmltundercode.github.io-957B2D?logo=googlechrome&logoColor=white&style=for-the-badge)](https://jmltundercode.github.io/)
[![GitHub](https://img.shields.io/badge/GitHub-JMLTUnderCode-181717?logo=github&logoColor=white&style=for-the-badge)](https://github.com/JMLTUnderCode)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-jmltundercode-0A66C2?logo=linkedin&logoColor=white&style=for-the-badge)](https://www.linkedin.com/in/jmltundercode)

</div>

Este es mi portafolio profesional, desarrollado en **React** y modernizado a partir de una versión inicial en HTML/CSS puro. Aquí muestro mis proyectos, experiencia y formas de contacto, integrando animaciones, filtrado dinámico y una experiencia visual atractiva.

## Características principales

- **Desarrollado con React** para una experiencia interactiva y moderna.
- **Animación 3D de avatar** usando modelos GLB y React Three Fiber.
- **Filtrado de proyectos** en el portafolio de manera dinámica y responsiva.
- **Estilos personalizados** y efectos visuales (como fondo neón animado).
- **Integración de iconos** con [react-icons](https://react-icons.github.io/react-icons/).
- **Responsive design** para dispositivos móviles y escritorio.
- **Enlaces sociales** que abren en nueva pestaña.
- **Código modular y documentado** para fácil mantenimiento y escalabilidad.

## Instalación y uso

1. Clona el repositorio:

   ```sh
   git clone https://github.com/JMLTUnderCode/portfolio.git
   cd portfolio
   ```

2. Instala las dependencias:

   ```sh
   pnpm install
   ```

3. Inicia el servidor de desarrollo:

   ```sh
   pnpm dev
   ```

4. Abre [http://localhost:5173/portfolio/](http://localhost:5173/portfolio/) en tu navegador.

## Scripts

Requiere Node.js 22.22.2 o superior (`jsdom@31` ya no admite Node 20), `pnpm@12.23.0` y Chromium de Playwright para E2E (`pnpm exec playwright install --with-deps chromium`).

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

Los comandos de la raíz trabajan solo sobre el portafolio. `agent-skills-installer/` es un proyecto independiente, con su propio `package.json`, lockfile y configuración de Biome: se instala y se valida desde su propia carpeta y queda fuera de los scripts, runners, compiladores y workflows de este repositorio.

## Validación

`pnpm run validate` ejecuta las fases en orden y se detiene en el primer fallo. Cada fase anuncia el comando que la ejecuta mediante `Cmd:`. Cuando una fase pasa, la salida se filtra: solo se imprimen líneas con avisos, advertencias, errores, fallos o deprecaciones, así que no aparecen los casos aprobados. Si una fase falla, se imprime el detalle completo de esa fase.

| Fase | Comando                                       | Propósito                                        |
| ---- | --------------------------------------------- | ------------------------------------------------ |
| 1    | `pnpm install --frozen-lockfile`              | Instalar dependencias con el lockfile congelado. |
| 2    | `pnpm run check:fix` o `pnpm run check` en CI | Validar formato y lint con Biome.                |
| 3    | `pnpm run typecheck`                          | Verificar TypeScript de la app y de E2E.         |
| 4    | `pnpm run test:coverage`                      | Ejecutar tests unitarios con cobertura.          |
| 5    | `pnpm run build`                              | Generar el build de producción.                  |
| 6    | `pnpm run test:e2e`                           | Ejecutar la suite E2E con Playwright.            |

Los tests E2E usan un worker para reducir carga local y levantan un preview en `http://localhost:4173/portfolio/`. Los reportes se generan en `playwright-report/` y los fallos en `test-results/`; ambos directorios, junto con `coverage/`, están ignorados por Git.

## Finales de línea

El repositorio fija LF para todo el texto con `.gitattributes` (`* text=auto eol=lf`) y `.editorconfig`. El índice y el working tree están normalizados a LF, así que el estado de Git no depende del sistema operativo ni de `core.autocrlf`: la regla `eol=lf` tiene prioridad sobre la conversión automática al hacer checkout, y los binarios (imágenes, modelos y tipografías) nunca se convierten. Si una herramienta externa guarda un archivo con CRLF, normalízalo antes de commitear; `git add --renormalize .` vuelve a aplicar la política al índice.

## Estructura del proyecto

- `/src/pages` — Páginas principales (About, Resume, GitHub Metrics y Projects)
- `/src/components` — Componentes reutilizables (Header, Avatar3D, Navbar, etc.)
- `/src/data` — Datos tipados de proyectos, habilidades, experiencia y métricas
- `/src/styles` — Archivos CSS personalizados
- `/src/test` — Configuración y mocks compartidos de Vitest
- `/tests/e2e` — Suite E2E de Playwright y Page Objects
- `/scripts/validate.mjs` — Pipeline centralizado de validación
- `/.github/workflows` — Pipelines de despliegue y validación en PR
- `/.gitattributes` y `/.editorconfig` — Política de finales de línea y formato del editor
- `/public/assets` — Imágenes, modelos 3D, iconos y recursos estáticos
- `/agent-skills-installer` — Proyecto independiente: instalador CLI de skills de agentes, con su propio ecosistema y comandos; fuera del build y de las validaciones del portafolio

## Créditos

- Basado en el diseño original de [@codewithsadee](https://github.com/codewithsadee).
- Mejorado y adaptado por Junior Miguel Lara Torres [@JMLTUnderCode](https://github.com/JMLTUnderCode).
