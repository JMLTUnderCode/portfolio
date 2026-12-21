import { BASE_URL, CATEGORIES } from '../constants';
import type { Project } from '../types.d';

/** Proyectos del portafolio con contenido bilingüe. */
export const PROJECTS: Project[] = [
    {
        title: 'ITBS Corp Notifier',
        titleEn: 'ITBS Corp Notifier',
        category: CATEGORIES.AUTOMATION,
        img: `${BASE_URL}assets/images/projects/project-itbsCorpNotifier.png`,
        alt: 'notificador de tickets ITSM',
        altEn: 'ITSM ticket notifier',
        description:
            'Integración entre la ITSM ServiceAide y Telegram: notificaciones de tickets en tiempo real, procesamiento asíncrono con Celery y Redis y siete servicios en Docker Compose. Proyecto profesional con repositorio privado.',
        descriptionEn:
            'Integration between the ITSM ServiceAide and Telegram: real-time ticket notifications, asynchronous processing with Celery and Redis, and seven services in Docker Compose. Professional project with a private repository.',
        state: 'Completado',
        stateEn: 'Completed',
        last_update: '2026-09-30',
    },
    {
        title: 'Agent Skills Template',
        titleEn: 'Agent Skills Template',
        category: CATEGORIES.TOOLING,
        img: `${BASE_URL}assets/images/projects/project-agentSkillsTemplate.png`,
        alt: 'plantilla de agent skills',
        altEn: 'agent skills template',
        githubUrl: 'https://github.com/JMLTUnderCode/agent-skills-template',
        description:
            'Plantilla portable para proyectos con agentes de IA: AGENTS.md, contexto del proyecto e instalador TUI que agrega skills desde Skills Hub. Compatible con Claude Code, Codex, Cursor y Antigravity.',
        descriptionEn:
            'Portable template for projects with AI agents: AGENTS.md, project context and a TUI installer that adds skills from Skills Hub. Compatible with Claude Code, Codex, Cursor and Antigravity.',
        state: 'Mantenido',
        stateEn: 'Maintained',
        last_update: '2026-11-30',
    },
    {
        title: 'Skills Hub',
        titleEn: 'Skills Hub',
        category: CATEGORIES.TOOLING,
        img: `${BASE_URL}assets/images/projects/project-skillsHub.png`,
        alt: 'catálogo de skills',
        altEn: 'skills catalog',
        githubUrl: 'https://github.com/JMLTUnderCode/skills-hub',
        description:
            'Catálogo de skills para desarrollo full stack que extiende Claude Code; es la fuente que consume el instalador de Agent Skills Template.',
        descriptionEn:
            'Catalog of skills for full stack development that extends Claude Code; it is the source consumed by the Agent Skills Template installer.',
        state: 'Mantenido',
        stateEn: 'Maintained',
        last_update: '2026-11-30',
    },
    {
        title: 'Portfolio Web',
        titleEn: 'Portfolio Web',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-web-portfolio.png`,
        alt: 'portafolio web',
        altEn: 'web portfolio',
        githubUrl: 'https://github.com/JMLTUnderCode/portfolio',
        projectUrl: 'https://jmltundercode.github.io/portfolio/#/about',
        description:
            'Portafolio personal en React y TypeScript, con pruebas unitarias, pruebas E2E y validación automática en cada PR.',
        descriptionEn:
            'Personal portfolio in React and TypeScript, with unit tests, E2E tests and automatic validation on every PR.',
        state: 'Completado',
        stateEn: 'Completed',
        last_update: '2026-12-01',
    },
    {
        title: 'Clontube',
        titleEn: 'Clontube',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-clontube.png`,
        alt: 'clontube',
        altEn: 'clontube',
        githubUrl: 'https://github.com/JMLTUnderCode/Clontube',
        projectUrl: 'https://jmltundercode.github.io/Clontube',
        description:
            'Clon de YouTube con catálogo de videos, reproductor propio y autenticación de usuarios. Frontend en React y TypeScript; backend en PHP y Django.',
        descriptionEn:
            'YouTube clone with a video catalog, custom player and user authentication. Frontend in React and TypeScript; backend in PHP and Django.',
        state: 'En desarrollo',
        stateEn: 'In development',
        last_update: '2025-09-27',
    },
    {
        title: 'Curso de React',
        titleEn: 'React Course',
        category: CATEGORIES.COURSES,
        img: `${BASE_URL}assets/images/projects/project-reactCourse-midudev.png`,
        alt: 'curso de react',
        altEn: 'react course',
        githubUrl: 'https://github.com/JMLTUnderCode/React_Course',
        description:
            'Ejercicios y proyectos cortos del curso de React de MiduDev: hooks, estado, renderizado y patrones de entrevista técnica.',
        descriptionEn:
            'Short exercises and projects from MiduDev React course: hooks, state, rendering and technical interview patterns.',
        state: 'En desarrollo',
        stateEn: 'In development',
        last_update: '2025-09-11',
    },
    {
        title: 'Dexel Survival Dungeon',
        titleEn: 'Dexel Survival Dungeon',
        category: CATEGORIES.GAME_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-dexelSurvivalDungeon.png`,
        alt: 'dexel survival dungeon',
        altEn: 'dexel survival dungeon',
        githubUrl: 'https://github.com/JMLTUnderCode/Dexel_Survival_Dungeon',
        projectUrl: 'https://jmltundercode.github.io/Dexel_Survival_Dungeon',
        description:
            'Shooter roguelike 2D en pixel art, escrito en Python: mazmorras procedurales, IA de enemigos con máquinas de estados y pathfinding A*.',
        descriptionEn:
            '2D pixel art roguelike shooter written in Python: procedural dungeons, enemy AI with state machines and A* pathfinding.',
        state: 'En desarrollo',
        stateEn: 'In development',
        last_update: '2025-12-09',
    },
    {
        title: 'Dashboard Ejecutivo para Institución Nacional',
        titleEn: 'Executive Dashboard for National Institution',
        category: CATEGORIES.WEB_DEVELOPMENT,
        img: `${BASE_URL}assets/images/projects/project-executive-dashboard.png`,
        alt: 'dashboard ejecutivo institucional',
        altEn: 'institutional executive dashboard',
        description:
            'Aplicación web interna que centraliza la carga, validación, visualización y análisis de rendiciones mensuales de ingresos. Construida con Google Apps Script, HTML5, Tailwind CSS, Chart.js y SheetJS, ofrece indicadores, ocho gráficos, matriz de calor, historial en Google Drive y un informe ejecutivo descargable en Word con apoyo de IA. Cuenta con 185 pruebas unitarias con Vitest, 72 pruebas E2E con Playwright y validación automática en cinco fases. Proyecto profesional con repositorio privado y acceso restringido por lista blanca de correos.',
        descriptionEn:
            'Internal web app that centralizes upload, validation, visualization and analysis of monthly revenue statements. Built with Google Apps Script, HTML5, Tailwind CSS, Chart.js and SheetJS, it provides KPIs, eight charts, a heat map, Google Drive history and a downloadable executive Word report with AI support. It has 185 unit tests with Vitest, 72 E2E tests with Playwright and automatic validation in five phases. Professional project with a private repository and whitelist-restricted access.',
        state: 'Mantenido',
        stateEn: 'Maintained',
        last_update: '2026-12-19',
    },
];
