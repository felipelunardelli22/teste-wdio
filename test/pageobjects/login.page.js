class LoginPage {
    get menuLogin() {
        return $('~Login')
    }
    get campoEmail() {
        return $('~input-email')
    }
    get campoSenha() {
        return $('~input-password')
    }
    get btnLogin() {
        return $('~button-LOGIN')
    }
    get msgSucessoLogin() {
        return $('id=android:id/message')
    }
    
    get btnOK() {
        return $('//android.widget.Button[@text="OK"]')
    }

    async abrirMenu() {
        await this.menuLogin.click();
    }

      async preencherLogin(email,senha) {
        await this.campoEmail.clearValue();
        await this.campoEmail.setValue(email);
        await this.campoSenha.clearValue();
        await this.campoSenha.setValue(senha);
        await this.btnLogin.click();
    }

    async mensagemAlerta(){
        return await this.msgSucessoLogin.getText();
    }
    async mensagemErro(texto){
        const msgError = $(`//android.widget.TextView[@text="${texto}"]`);
        await expect(msgError).toHaveText(texto);
    }

}
export { LoginPage }