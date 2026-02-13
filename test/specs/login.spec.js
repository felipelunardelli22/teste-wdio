import { LoginPage } from "../pageobjects/login.page";

describe('Funcionalidade : Login', () => {

    const loginPage = new LoginPage();

    beforeEach(async () => {
        await loginPage.abrirMenu();
    });

       afterEach(async() => {
        await browser.relaunchActiveApp();
    });

    it('Deve fazer login com sucesso', async () => {
        await loginPage.preencherLogin('teste@teste.com','Senha@1234');
        await browser.pause(10000);
        expect(await loginPage.mensagemAlerta()).toEqual('You are logged in!')

    });
    it('Deve falhar com email invalido', async () => {
        await loginPage.preencherLogin('teste','Senha@1234');
        await loginPage.mensagemErro("Please enter a valid email address");
        await browser.pause(5000);
    })

    it('Deve falhar com senha invalido', async () => {
        await loginPage.preencherLogin('teste@teste.com','Senh');
        await loginPage.mensagemErro("Please enter at least 8 characters");
        await browser.pause(5000);
    })
});
