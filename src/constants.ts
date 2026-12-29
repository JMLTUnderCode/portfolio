/** Ruta base de los recursos públicos y categorías compartidas por filtros y proyectos. */
export const BASE_URL = import.meta.env.BASE_URL;

export const CATEGORIES = {
    ALL: 'all',
    AUTOMATION: 'automation',
    WEB_DEVELOPMENT: 'web-development',
    AI: 'ai',
    COURSES: 'courses',
    TOOLING: 'tooling',
    GAME_DEVELOPMENT: 'game-development',
} as const;

export type Category = (typeof CATEGORIES)[keyof typeof CATEGORIES];

/** Etiquetas bilingües de cada categoría, usadas por filtros, tarjetas y modal. */
export const CATEGORY_LABELS: Record<Category, { en: string; es: string }> = {
    [CATEGORIES.ALL]: { en: 'All', es: 'Todos' },
    [CATEGORIES.AUTOMATION]: { en: 'Automation', es: 'Automatización' },
    [CATEGORIES.WEB_DEVELOPMENT]: { en: 'Web Development', es: 'Desarrollo Web' },
    [CATEGORIES.AI]: { en: 'Artificial Intelligence', es: 'Inteligencia Artificial' },
    [CATEGORIES.COURSES]: { en: 'Courses', es: 'Cursos' },
    [CATEGORIES.TOOLING]: { en: 'Tooling', es: 'Herramientas' },
    [CATEGORIES.GAME_DEVELOPMENT]: { en: 'Game Development', es: 'Desarrollo de juegos' },
};

/** Devuelve la etiqueta de una categoría en el idioma indicado. */
export function getCategoryLabel(category: Category, lang: 'es' | 'en'): string {
    return CATEGORY_LABELS[category][lang];
}
