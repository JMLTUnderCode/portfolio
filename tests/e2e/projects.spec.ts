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
        const card = projects.card('ITBS Corp Notifier');
        await card.locator('.project-link').hover();
        await expect.poll(() => projects.getFirstIconOpacity()).toBeGreaterThan(0.95);
    });

    test('abre y cierra el modal restaurando el scroll', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.openProject('Portfolio Web');
        await expect.poll(() => projects.modalCoversNavbar()).toBe(true);
        await projects.closeModal();
    });

    test('filtra por Desarrollo web', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Web Development');
        await expect(projects.categoryCards('desarrollo web')).toHaveCount(3);
        await expect(projects.cards).toHaveCount(3);
    });

    test('filtra por Desarrollo de juegos', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Game Development');
        await expect(projects.categoryCards('desarrollo de juegos')).toHaveCount(1);
        await expect(projects.card('Dexel Survival Dungeon')).toBeVisible();
    });

    test('filtra por Automatización', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Automation');
        await expect(projects.categoryCards('automatización')).toHaveCount(1);
        await expect(projects.card('ITBS Corp Notifier')).toBeVisible();
    });

    test('filtra por Herramientas', async ({ page }) => {
        const projects = new ProjectsPage(page);
        await projects.filterBy('Tooling');
        await expect(projects.categoryCards('herramientas')).toHaveCount(2);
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
});
