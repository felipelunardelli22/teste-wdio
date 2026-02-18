import { SignPage } from "../pageobjects/signIn.page"

describe('Funcionalidade: Cadastro', () => {

    const signInPage = new SignPage();

    // ==========================
    // CONFIGURAÇÃO INICIAL
    // ==========================
    beforeEach(async () => {
        await signInPage.abrirSignInMenu();
    });

    // ==========================
    // FLUXO PRINCIPAL (Caminho Feliz)
    // ==========================
    it('Deve cadastrar com sucesso', async () => {

        await signInPage.preencherSignUp('teste@teste.com', 'Senha@1234');
        await expect(signInPage.msgSucessoSignIn)
            .toHaveText('You successfully signed up!');
    });

    // ==========================
    // FLUXOS NEGATIVOS
    // ==========================

    it('Deve falhar com email invalido', async () => {

        await signInPage.preencherSignUp('teste', 'Senha@1234');
        await signInPage.mensagemErro("Please enter a valid email address");
    });

    it('Deve falhar com senha invalida', async () => {

        await signInPage.preencherSignUp('teste@teste.com', 'Senh');
        await signInPage.mensagemErro("Please enter at least 8 characters");
    });

});
