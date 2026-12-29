import { describe, expect, it } from 'vitest';
import { CATEGORIES, CATEGORY_LABELS } from '../constants';
import type { Project } from '../types.d';
import { PROJECTS } from './projects';

describe('Proyectos - integridad referencial', () => {
    it('debe tener al menos un proyecto', () => {
        expect(PROJECTS.length).toBeGreaterThan(0);
    });

    it('cada proyecto debe tener categorías válidas de CATEGORIES', () => {
        const categoriasValidas = Object.values(CATEGORIES);
        PROJECTS.forEach((proyecto) => {
            expect(proyecto.categories.length).toBeGreaterThan(0);
            proyecto.categories.forEach((categoria) => {
                expect(categoriasValidas).toContain(categoria);
                expect(categoria).not.toBe(CATEGORIES.ALL);
            });
        });
    });

    it('cada proyecto debe tener categorías únicas', () => {
        PROJECTS.forEach((proyecto) => {
            expect(new Set(proyecto.categories).size).toBe(proyecto.categories.length);
        });
    });

    it('cada proyecto debe tener un stack tecnológico no vacío y sin duplicados', () => {
        PROJECTS.forEach((proyecto) => {
            expect(proyecto.stack.length).toBeGreaterThan(0);
            proyecto.stack.forEach((tecnologia) => {
                expect(typeof tecnologia).toBe('string');
                expect(tecnologia.trim().length).toBeGreaterThan(0);
            });
            expect(new Set(proyecto.stack).size).toBe(proyecto.stack.length);
        });
    });

    it('cada proyecto debe tener img que referencia a public/', () => {
        PROJECTS.forEach((proyecto) => {
            expect(proyecto.img).toContain('assets/');
        });
    });

    it('cada proyecto debe cumplir con la interfaz Project', () => {
        PROJECTS.forEach((proyecto: Project) => {
            expect(typeof proyecto.title).toBe('string');
            expect(Array.isArray(proyecto.categories)).toBe(true);
            expect(Array.isArray(proyecto.stack)).toBe(true);
            expect(typeof proyecto.img).toBe('string');
            expect(typeof proyecto.alt).toBe('string');
            expect(typeof proyecto.state).toBe('string');
            expect(typeof proyecto.last_update).toBe('string');
        });
    });

    it('cada categoría distinta de ALL debe tener etiqueta en español e inglés', () => {
        const categorias = Object.values(CATEGORIES).filter((cat) => cat !== CATEGORIES.ALL);
        categorias.forEach((categoria) => {
            expect(CATEGORY_LABELS[categoria].es.length).toBeGreaterThan(0);
            expect(CATEGORY_LABELS[categoria].en.length).toBeGreaterThan(0);
        });
    });
});
