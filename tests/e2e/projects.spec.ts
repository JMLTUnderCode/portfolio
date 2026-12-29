import { expect, test } from './fixtures';
import { ProjectsPage } from './pages/ProjectsPage';

test.describe('Projects Page', () => {
    test.beforeEach(async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.goto();
    });

    test('carga el listado de proyectos', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await expect(projects.cards).toHaveCount(8);
        await expect(projects.card('Portfolio Web')).toBeVisible();
        await expect(projects.card('ITBS Corp Notifier')).toBeVisible();
        await expect(projects.card('Agent Skills Template')).toBeVisible();
        await expect(projects.card('Skills Hub')).toBeVisible();
    });

    test('carga las imágenes locales', async ({ page }) => {
        const projects = new ProjectsPage(page);
        const images = projects.cards.locator('img');

        await expect(images).toHaveCount(8);
        for (const image of await images.all()) {
            await expect
                .poll(async () =>
                    image.evaluate((element) => {
                        const img = element as HTMLImageElement;
                        return img.complete && img.naturalWidth > 0;
                    })
                )
                .toBe(true);
        }
    });

    test('el hover muestra el icono', async ({ page }) => {
        const projects = new ProjectsPage(page);
        const card = projects.cards.first();
        await card.locator('.project-link').hover();
        await expect.poll(() => projects.getFirstIconOpacity()).toBeGreaterThan(0.95);
    });

    test('abre y cierra el modal restaurando el scroll', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.openProject('Portfolio Web');
        await expect.poll(() => projects.modalCoversNavbar()).toBe(true);
        await expect(projects.modal.locator('.project-modal-link')).toHaveCount(2);
        await projects.closeModal();
    });

    test('muestra categorías, stack y estado en la modal del Dashboard', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.openProject('Executive Dashboard for National Institution');

        await expect(projects.modalCategoryChips).toHaveCount(3);
        await expect(projects.modalCategoryChips).toHaveText([
            'Web Development',
            'Automation',
            'Artificial Intelligence',
        ]);
        await expect(projects.modalStackBadges).toHaveCount(8);
        await expect(projects.modalStackBadges.first()).toHaveText('Google Apps Script');
        await expect(projects.modalStackBadges.first()).toHaveCSS('font-family', /JetBrains Mono/);
        const prefix = await projects.modalStackBadges
            .first()
            .evaluate((element) => getComputedStyle(element, '::before').content);
        expect(prefix).toBe('">"');
        await expect(projects.modal.locator('img')).toHaveCount(0);
        await expect(projects.modal.locator('.project-modal-links')).toHaveCount(0);

        await projects.closeModal();
    });

    test('mantiene la modal abierta con clics dentro y la cierra con la equis o fuera', async ({
        page,
    }) => {
        const projects = new ProjectsPage(page);
        await projects.openProject('Portfolio Web');

        await projects.modalTitle.click();
        await projects.modal.locator('.project-modal-text').click();
        await projects.modalCategoryChips.first().click();
        await projects.modalStackBadges.first().click();
        await expect(projects.modal).toBeVisible();

        const [popup] = await Promise.all([
            page.context().waitForEvent('page'),
            projects.modal.locator('.project-modal-link').first().click(),
        ]);
        await popup.close();
        await expect(projects.modal).toBeVisible();

        await projects.closeModal();

        await projects.openProject('Portfolio Web');
        await projects.modal.getByRole('button', { name: 'Close' }).click();
        await expect(projects.modal).toHaveCount(0);
        await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
    });

    test('filtra por Desarrollo web', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Web Development');
        await expect(projects.categoryCards('web-development')).toHaveCount(4);
        await expect(projects.cards).toHaveCount(4);
        await expect(projects.card('Executive Dashboard for National Institution')).toBeVisible();
        await expect(projects.card('React Course')).toBeVisible();
    });

    test('filtra por Automatización', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Automation');
        await expect(projects.categoryCards('automation')).toHaveCount(2);
        await expect(projects.card('Executive Dashboard for National Institution')).toBeVisible();
        await expect(projects.card('ITBS Corp Notifier')).toBeVisible();
    });

    test('filtra por Inteligencia Artificial', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Artificial Intelligence');
        await expect(projects.categoryCards('ai')).toHaveCount(3);
        await expect(projects.card('Executive Dashboard for National Institution')).toBeVisible();
        await expect(projects.card('Agent Skills Template')).toBeVisible();
        await expect(projects.card('Skills Hub')).toBeVisible();
    });

    test('filtra por Cursos', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Courses');
        await expect(projects.categoryCards('courses')).toHaveCount(1);
        await expect(projects.card('React Course')).toBeVisible();
    });

    test('filtra por Herramientas', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Tooling');
        await expect(projects.categoryCards('tooling')).toHaveCount(2);
    });

    test('filtra por Desarrollo de juegos', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Game Development');
        await expect(projects.categoryCards('game-development')).toHaveCount(1);
        await expect(projects.card('Dexel Survival Dungeon')).toBeVisible();
    });

    test('muestra títulos y categorías', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await expect(projects.cards.locator('.project-title')).toHaveCount(8);
        await expect(projects.cards.locator('.project-category')).toHaveCount(8);
    });

    test('mantiene el listado en móvil @mobile', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await expect(projects.cards).toHaveCount(8);
    });

    test('mantiene la modal dentro del viewport y con desplazamiento interno en móvil @mobile', async ({
        page,
    }) => {
        const projects = new ProjectsPage(page);
        await projects.openProject('ITBS Corp Notifier');
        await expect(projects.modalTitle).toBeInViewport();

        const metrics = await projects.modal.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            const content = element.querySelector('.project-modal-content');
            if (!content) throw new Error('No se encontró el contenido de la modal');
            return {
                top: rect.top,
                bottom: rect.bottom,
                viewportHeight: window.innerHeight,
                contentClientHeight: content.clientHeight,
                contentScrollHeight: content.scrollHeight,
            };
        });
        expect(metrics.top).toBeGreaterThanOrEqual(0);
        expect(metrics.bottom).toBeLessThanOrEqual(metrics.viewportHeight);
        expect(metrics.contentScrollHeight).toBeGreaterThan(metrics.contentClientHeight);

        await projects.modal.locator('.project-modal-content').evaluate((element) => {
            element.scrollTop = element.scrollHeight;
        });
        await expect(projects.modal.locator('.project-modal-meta-value').last()).toBeInViewport();
        await expect(projects.modal.getByRole('button', { name: 'Close' })).toBeInViewport();
    });
});
