import type { Category } from './constants';

/** Formación académica mostrada en la página de currículum. */
export interface Education {
    name: string;
    nameEn?: string;
    start: string;
    startEn?: string;
    end: string;
    endEn?: string;
    description: string;
    descriptionEn?: string;
}

/** Experiencia laboral mostrada en la página de currículum. */
export interface Experience {
    name: string;
    nameEn?: string;
    start: string;
    startEn?: string;
    end: string;
    endEn?: string;
    description: string;
    descriptionEn?: string;
}

/** Habilidad individual con su logo, nivel y clase visual. */
export interface Skill {
    name: string;
    logo: string;
    level: string;
    tagClass: string;
}

/** Agrupación temática de habilidades. */
export interface SkillGroup {
    category: string;
    categoryEn?: string;
    skills: Skill[];
}

/** Tarjeta de métrica de GitHub con su imagen y descripción. */
export interface Metric {
    title: string;
    titleEn?: string;
    img: string;
    url: string;
    description: string;
    descriptionEn?: string;
}

/** Proyecto del portafolio con datos bilingües opcionales. */
export interface Project {
    title: string;
    titleEn?: string;
    /** Categorías del proyecto; la primera es la principal y se muestra en la tarjeta. */
    categories: Category[];
    /** Tecnologías del proyecto mostradas como badges en la modal. */
    stack: string[];
    img: string;
    alt: string;
    altEn?: string;
    githubUrl?: string;
    projectUrl?: string;
    description?: string;
    descriptionEn?: string;
    state: string;
    stateEn?: string;
    last_update: string;
}

export interface Service {
    icon: string;
    alt: string;
    title: string;
    text: string;
    altEn?: string;
    titleEn?: string;
    textEn?: string;
}
