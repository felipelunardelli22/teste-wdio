import { FormPage } from "../pageobjects/forms.page";
describe('Tela de formulario ', () => {

    const formPage = new FormPage();

    beforeEach(async () => {

        await formPage.abrirMenuForm();

    });


    it('Deve validar se o texto foi preenchido', async () => {
        await formPage.preencherTexto('Teste Appium');
        expect(await formPage.validarTexto()).toEqual('Teste Appium')

    });

    it('Validar a seleção do dropdown', async () => {
        await formPage.selecionarOpcao('webdriver.io is awesome');
        expect(await formPage.validarOpcao()).toEqual('webdriver.io is awesome')
        await browser.pause(5000);
    });
    it('Deve alterar a opção de ON para OFF', async () => {
        await formPage.selecionarSwitch();
    });
});