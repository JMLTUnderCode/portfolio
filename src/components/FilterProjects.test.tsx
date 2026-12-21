import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CATEGORIES } from '../constants';
import { PROJECTS } from '../data/projects';
import { LanguageProvider } from '../i18n';
import { FilterProjects } from './FilterProjects';

describe('FilterProjects - filtrado por categoría', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        window.localStorage.setItem('portfolio:lang', 'es');
    });

    afterEach(() => {
        document.body.style.overflow = '';
        vi.restoreAllMocks();
    });

    it('debe renderizar todos los filtros de categoría', () => {
        const { container } = render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );
        const filterList = container.querySelector('[data-testid="filter-list"]') as HTMLElement;
        const buttons = within(filterList).getAllByRole('button');
        expect(buttons.length).toBe(Object.values(CATEGORIES).length);
    });

    it('debe tener botón para cada categoría de CATEGORIES', () => {
        const { container } = render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );
        const filterList = container.querySelector('[data-testid="filter-list"]') as HTMLElement;
        const buttonNames = within(filterList)
            .getAllByRole('button')
            .map((button) => button.textContent);
        const expectedLabels: Record<string, string> = {
            todos: 'Todos',
            'desarrollo web': 'Desarrollo Web',
            cursos: 'Cursos',
            'desarrollo de juegos': 'Desarrollo de Juegos',
            automatización: 'Automatización',
            herramientas: 'Herramientas',
        };
        Object.values(CATEGORIES).forEach((category) => {
            expect(buttonNames).toContain(expectedLabels[category]);
        });
    });

    it('debe mostrar todos los proyectos por defecto', () => {
        const { container } = render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );
        const projectItems = container.querySelectorAll('[data-filter-item]');
        expect(projectItems).toHaveLength(PROJECTS.length);
        const webProjects = PROJECTS.filter(
            (project) => project.category === CATEGORIES.WEB_DEVELOPMENT
        );
        expect(
            container.querySelectorAll(`[data-category="${CATEGORIES.WEB_DEVELOPMENT}"]`)
        ).toHaveLength(webProjects.length);
    });

    it('debe filtrar proyectos al elegir una categoría en el selector', async () => {
        const user = userEvent.setup();
        const { container } = render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );
        const select = container.querySelector<HTMLButtonElement>(
            '[data-select]'
        ) as HTMLButtonElement;

        await user.click(select);
        expect(select).toHaveClass('active');
        const selectList = container.querySelector<HTMLElement>('.select-list') as HTMLElement;
        expect(within(selectList).getAllByRole('button')).toHaveLength(
            Object.values(CATEGORIES).length
        );

        await user.click(within(selectList).getByRole('button', { name: 'Desarrollo Web' }));
        expect(container.querySelector('[data-selecct-value]')).toHaveTextContent('Desarrollo Web');
        expect(container.querySelector('.select-list')).toBeNull();
        expect(select).not.toHaveClass('active');
        const webProjects = PROJECTS.filter(
            (project) => project.category === CATEGORIES.WEB_DEVELOPMENT
        );
        expect(container.querySelectorAll('[data-filter-item]')).toHaveLength(webProjects.length);
        expect(
            within(screen.getByTestId('filter-list')).getByRole('button', {
                name: 'Desarrollo Web',
            })
        ).toHaveClass('active');
    });

    it('debe filtrar proyectos al elegir la categoría Cursos', async () => {
        const user = userEvent.setup();
        const { container } = render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );

        await user.click(
            within(screen.getByTestId('filter-list')).getByRole('button', {
                name: 'Cursos',
            })
        );

        expect(container.querySelectorAll('[data-filter-item]')).toHaveLength(1);
    });

    it('debe abrir y cerrar el modal del proyecto restaurando el overflow', async () => {
        const user = userEvent.setup();
        render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );
        const projectLink = screen
            .getByRole('heading', { name: 'Portfolio Web' })
            .closest('.project-link') as HTMLElement;

        await user.click(projectLink);

        expect(document.body.style.overflow).toBe('hidden');
        const modal = document.querySelector<HTMLElement>('.project-modal') as HTMLElement;
        expect(within(modal).getByRole('heading', { name: 'Portfolio Web' })).toBeInTheDocument();
        expect(within(modal).getByText('Estado: Completado')).toBeInTheDocument();
        expect(within(modal).getByRole('link', { name: /github/i })).toHaveAttribute(
            'href',
            PROJECTS[0].githubUrl
        );
        expect(within(modal).getByRole('link', { name: /demo en vivo/i })).toHaveAttribute(
            'href',
            PROJECTS[0].projectUrl
        );

        await user.click(within(modal).getByRole('button'));
        await waitFor(() => expect(document.querySelector('.project-modal')).toBeNull(), {
            timeout: 1000,
        });
        expect(document.body.style.overflow).toBe('');
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        const { container } = render(
            <LanguageProvider>
                <FilterProjects />
            </LanguageProvider>
        );
        expect(container.querySelectorAll('[data-filter-item]').length).toBeGreaterThan(0);
    });
});
