import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CATEGORIES, CATEGORY_LABELS } from '../constants';
import { PROJECTS } from '../data/projects';
import { LanguageProvider } from '../i18n';
import { FilterProjects } from './FilterProjects';

const renderFilters = () =>
    render(
        <LanguageProvider>
            <FilterProjects />
        </LanguageProvider>
    );

const projectByTitle = (title: string) => {
    const project = PROJECTS.find((item) => item.title === title);
    if (!project) throw new Error(`Proyecto no encontrado: ${title}`);
    return project;
};

const EXPECTED_COUNTS: Record<string, string> = {
    [CATEGORIES.ALL]: '8',
    [CATEGORIES.AUTOMATION]: '2',
    [CATEGORIES.WEB_DEVELOPMENT]: '4',
    [CATEGORIES.AI]: '3',
    [CATEGORIES.COURSES]: '1',
    [CATEGORIES.TOOLING]: '2',
    [CATEGORIES.GAME_DEVELOPMENT]: '1',
};

const FILTER_CASES = [
    [CATEGORIES.AUTOMATION, 2],
    [CATEGORIES.WEB_DEVELOPMENT, 4],
    [CATEGORIES.AI, 3],
    [CATEGORIES.COURSES, 1],
    [CATEGORIES.TOOLING, 2],
    [CATEGORIES.GAME_DEVELOPMENT, 1],
] as const;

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
        renderFilters();
        const filterList = screen.getByTestId('filter-list');
        const buttons = within(filterList).getAllByRole('button');
        expect(buttons.length).toBe(Object.values(CATEGORIES).length);
    });

    it('debe mostrar las etiquetas en el orden definido por CATEGORIES', () => {
        renderFilters();
        const filterList = screen.getByTestId('filter-list');
        const buttons = within(filterList).getAllByRole('button');
        const expectedLabels = Object.values(CATEGORIES).map(
            (category) => CATEGORY_LABELS[category].es
        );
        const buttonLabels = buttons.map((button) => button.querySelector('span')?.textContent);
        expect(buttonLabels).toEqual(expectedLabels);
    });

    it('debe mostrar el conteo de proyectos por categoría', () => {
        renderFilters();
        const filterList = screen.getByTestId('filter-list');
        Object.values(CATEGORIES).forEach((category) => {
            const button = within(filterList).getByRole('button', {
                name: CATEGORY_LABELS[category].es,
            });
            expect(button.querySelector('.filter-count')?.textContent).toBe(
                EXPECTED_COUNTS[category]
            );
        });
    });

    it('debe mostrar todos los proyectos por defecto', () => {
        const { container } = renderFilters();
        const projectItems = container.querySelectorAll('[data-filter-item]');
        expect(projectItems).toHaveLength(PROJECTS.length);
        const webProjects = PROJECTS.filter((project) =>
            project.categories.includes(CATEGORIES.WEB_DEVELOPMENT)
        );
        expect(
            container.querySelectorAll(`[data-categories~="${CATEGORIES.WEB_DEVELOPMENT}"]`)
        ).toHaveLength(webProjects.length);
    });

    it('debe filtrar proyectos al elegir una categoría en el selector', async () => {
        const user = userEvent.setup();
        const { container } = renderFilters();
        const select = container.querySelector<HTMLButtonElement>(
            '[data-select]'
        ) as HTMLButtonElement;

        await user.click(select);
        expect(select).toHaveClass('active');
        const selectList = container.querySelector<HTMLElement>('.select-list') as HTMLElement;
        expect(within(selectList).getAllByRole('button')).toHaveLength(
            Object.values(CATEGORIES).length
        );
        Object.values(CATEGORIES).forEach((category) => {
            const option = within(selectList).getByRole('button', {
                name: CATEGORY_LABELS[category].es,
            });
            expect(option.querySelector('.filter-count')?.textContent).toBe(
                EXPECTED_COUNTS[category]
            );
        });

        await user.click(within(selectList).getByRole('button', { name: 'Desarrollo Web' }));
        const selectedValue = container.querySelector('[data-selecct-value]');
        expect(selectedValue).toHaveTextContent('Desarrollo Web');
        expect(selectedValue).toHaveTextContent('(4)');
        expect(container.querySelector('.select-list')).toBeNull();
        expect(select).not.toHaveClass('active');
        const webProjects = PROJECTS.filter((project) =>
            project.categories.includes(CATEGORIES.WEB_DEVELOPMENT)
        );
        expect(container.querySelectorAll('[data-filter-item]')).toHaveLength(webProjects.length);
        expect(
            within(screen.getByTestId('filter-list')).getByRole('button', {
                name: 'Desarrollo Web',
            })
        ).toHaveClass('active');
    });

    it.each(FILTER_CASES)(
        'debe filtrar por %s mostrando %i proyectos',
        async (category, expectedCount) => {
            const user = userEvent.setup();
            const { container } = renderFilters();
            const filterList = screen.getByTestId('filter-list');

            await user.click(
                within(filterList).getByRole('button', { name: CATEGORY_LABELS[category].es })
            );

            const projectItems = Array.from(container.querySelectorAll('[data-filter-item]'));
            expect(projectItems).toHaveLength(expectedCount);
            projectItems.forEach((item) => {
                expect(item.getAttribute('data-categories')?.split(' ')).toContain(category);
            });
        }
    );

    it('debe mostrar solo la categoría principal en la tarjeta', () => {
        renderFilters();

        const courseCard = screen
            .getByRole('heading', { name: 'Curso de React' })
            .closest('.project-link') as HTMLElement;
        expect(within(courseCard).getByText('Cursos')).toBeInTheDocument();
        expect(within(courseCard).queryByText('Desarrollo Web')).toBeNull();

        const dashboardCard = screen
            .getByRole('heading', { name: 'Dashboard Ejecutivo para Institución Nacional' })
            .closest('.project-link') as HTMLElement;
        expect(within(dashboardCard).getByText('Desarrollo Web')).toBeInTheDocument();
        expect(within(dashboardCard).queryByText('Automatización')).toBeNull();
    });

    it('debe abrir y cerrar el modal del proyecto restaurando el overflow', async () => {
        const user = userEvent.setup();
        renderFilters();
        const portfolio = projectByTitle('Portfolio Web');
        const projectLink = screen
            .getByRole('heading', { name: 'Portfolio Web' })
            .closest('.project-link') as HTMLElement;

        await user.click(projectLink);

        expect(document.body.style.overflow).toBe('hidden');
        const modal = document.querySelector<HTMLElement>('.project-modal') as HTMLElement;
        expect(within(modal).getByRole('heading', { name: 'Portfolio Web' })).toBeInTheDocument();
        expect(within(modal).getByText('Estado')).toBeInTheDocument();
        expect(within(modal).getByText('Completado')).toBeInTheDocument();
        expect(within(modal).getByText('Última actualización')).toBeInTheDocument();
        expect(within(modal).getByText('Stack tecnológico')).toBeInTheDocument();
        expect(
            Array.from(modal.querySelectorAll('.project-modal-category')).map(
                (chip) => chip.textContent
            )
        ).toEqual(['Desarrollo Web']);
        expect(
            Array.from(modal.querySelectorAll('.project-stack-badge')).map(
                (badge) => badge.textContent
            )
        ).toEqual(portfolio.stack);
        expect(within(modal).getByRole('link', { name: /github/i })).toHaveAttribute(
            'href',
            portfolio.githubUrl ?? ''
        );
        expect(within(modal).getByRole('link', { name: /demo en vivo/i })).toHaveAttribute(
            'href',
            portfolio.projectUrl ?? ''
        );

        await user.click(within(modal).getByRole('button', { name: 'Cerrar' }));
        await waitFor(() => expect(document.querySelector('.project-modal')).toBeNull(), {
            timeout: 1000,
        });
        expect(document.body.style.overflow).toBe('');
    });

    it('debe mostrar categorías, stack y estado del Dashboard sin enlaces', async () => {
        const user = userEvent.setup();
        renderFilters();
        const dashboard = projectByTitle('Dashboard Ejecutivo para Institución Nacional');
        const projectLink = screen
            .getByRole('heading', { name: 'Dashboard Ejecutivo para Institución Nacional' })
            .closest('.project-link') as HTMLElement;

        await user.click(projectLink);

        const modal = document.querySelector<HTMLElement>('.project-modal') as HTMLElement;
        const categoryChips = Array.from(modal.querySelectorAll('.project-modal-category')).map(
            (chip) => chip.textContent
        );
        expect(categoryChips).toEqual([
            'Desarrollo Web',
            'Automatización',
            'Inteligencia Artificial',
        ]);
        const stackBadges = Array.from(modal.querySelectorAll('.project-stack-badge')).map(
            (badge) => badge.textContent
        );
        expect(stackBadges).toEqual(dashboard.stack);
        expect(stackBadges).toHaveLength(8);
        expect(within(modal).getByText('Mantenido')).toBeInTheDocument();
        expect(within(modal).getByText('19 - diciembre - 2026')).toBeInTheDocument();
        expect(within(modal).queryByRole('link')).toBeNull();
        expect(modal.querySelector('.project-modal-links')).toBeNull();
    });

    it('debe mantenerse abierta con clics dentro y cerrarse al hacer clic fuera', async () => {
        const user = userEvent.setup();
        renderFilters();
        const projectLink = screen
            .getByRole('heading', { name: 'Portfolio Web' })
            .closest('.project-link') as HTMLElement;

        await user.click(projectLink);

        const modal = document.querySelector<HTMLElement>('.project-modal') as HTMLElement;
        await user.click(within(modal).getByRole('heading', { name: 'Portfolio Web' }));
        await user.click(modal.querySelector('.project-modal-text') as HTMLElement);
        await user.click(within(modal).getByText('Stack tecnológico'));
        await user.click(modal.querySelector('.project-stack-badge') as HTMLElement);
        await user.click(within(modal).getByText('Completado'));
        expect(document.querySelector('.project-modal')).not.toBeNull();
        expect(document.body.style.overflow).toBe('hidden');

        await user.click(document.querySelector('.metric-modal-overlay') as HTMLElement);
        await waitFor(() => expect(document.querySelector('.project-modal')).toBeNull(), {
            timeout: 1000,
        });
        expect(document.body.style.overflow).toBe('');
    });

    it('debe renderizar en inglés', () => {
        window.localStorage.setItem('portfolio:lang', 'en');
        renderFilters();
        const filterList = screen.getByTestId('filter-list');
        Object.values(CATEGORIES).forEach((category) => {
            expect(
                within(filterList).getByRole('button', { name: CATEGORY_LABELS[category].en })
            ).toBeInTheDocument();
        });
        const courseCard = screen
            .getByRole('heading', { name: 'React Course' })
            .closest('.project-link') as HTMLElement;
        expect(within(courseCard).getByText('Courses')).toBeInTheDocument();
    });
});
