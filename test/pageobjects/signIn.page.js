class SignPage {

    // ==========================
    // ELEMENTOS DA TELA - SIGN UP
    // ==========================

    // Menu principal de Login
    get signInMenu() {
        return $('~Login')
    }

    // Botão que direciona para o formulário de cadastro
    get signUpform() {
        return $('~button-sign-up-container')
    }

    // Campo de preenchimento de e-mail
    get campoEmail() {
        return $('~input-email')
    }

    // Campo de senha
    get campoSenha() {
        return $('~input-password')
    }

    // Campo de confirmação de senha
    get campoConfirmaSenha() {
        return $('~input-repeat-password')
    }

    // Botão para finalizar cadastro
    get btnsignUp() {
        return $('~button-SIGN UP')
    }

    // Mensagem de alerta exibida após tentativa de cadastro
    get msgSucessoSignIn(){
        return $('id=android:id/message')
    }

    // ==========================
    // MÉTODOS DE INTERAÇÃO
    // ==========================

    // Abre o menu Login e acessa a aba Sign Up
    async abrirSignInMenu() {
        await this.signInMenu.click();
        await this.signUpform.click();
    }

    // Preenche formulário completo de cadastro
    async preencherSignUp(email, senha) {
        await this.campoEmail.clearValue();
        await this.campoEmail.setValue(email);

        await this.campoSenha.clearValue();
        await this.campoSenha.setValue(senha);

        await this.campoConfirmaSenha.clearValue();
        await this.campoConfirmaSenha.setValue(senha);

        await this.btnsignUp.click();
    }

    // Retorna o texto da mensagem exibida
    async mensagemAlerta(){
        return await this.msgSucessoSignIn.getText();
    }

    // Valida mensagem de erro dinâmica
    async mensagemErro(texto){
        const msgError = $(`//android.widget.TextView[@text="${texto}"]`);
        await expect(msgError).toHaveText(texto);
    }
}

export { SignPage }
