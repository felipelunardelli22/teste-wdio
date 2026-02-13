import { SwipePage } from "../pageobjects/swipe.page"

describe('Swipe Exemplo', () => {

    const swipePage = new SwipePage();

    beforeEach(async () => {

        await swipePage.abrirSwipeMenu();

    });
    it('Deve realizar o swipe para a direita', async () => {
        const { width, height } = await driver.getWindowSize();

        // Centro da tela
        const startX = width / 2;
        const startY = height / 2;

        // 20% da tela (lado esquerdo)
        const endX = width * 0.2;
        const endY = height / 2;

        await driver.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: startX, y: startY },
                { type: 'pointerDown', button: 0 },
                { type: 'pointerMove', duration: 500, x: endX, y: endY },
                { type: 'pointerUp', button: 0 }
            ]
        }]);

        await driver.releaseActions();
    });

    it('Deve arrastar para cima usando coordenadas', async () => {
        await driver.swipe('down') // primeiro desce
        await driver.pause(3000) // espera 3 segundos

        await driver.action('pointer')
            .move({ duration: 0, x: 768, y: 192 })
            .down({ button: 0 })
            .move({ duration: 1000, x: 729, y: 2031 })
            .up({ button: 0 })
            .perform();
    });

    it('Deve arrastar pro lado', async () => {
        const carousel = $("-android uiautomator:new UiSelector().resourceId(\"__CAROUSEL_ITEM_0_READY__\")");

        await browser.swipe({
            direction: 'left',
            duration: 5000,
            percent: 0.5,
            scrollableElement: carousel,
        })
    })
});
