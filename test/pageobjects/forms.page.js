class FormPage {
    get menuForm() {
        return $("accessibility id:Forms")
    }
    get campoTexto(){
       return $("accessibility id:text-input")
    }
    get labelResultado(){
       return $("accessibility id:input-text-result")
    }
    get dropDown(){
        return $("-android uiautomator:new UiSelector().resourceId(\"text_input\")");
    }

    get switchOption(){
        return $('accessibility id:switch')
    }
    
    async abrirMenuForm(){
        await this.menuForm.click();
    }
       async preencherTexto(texto){
        await this.campoTexto.addValue(texto);
    }
    async validarTexto(){
        return await this.labelResultado.getText();
    }
    async selecionarOpcao(txtOpcao){
        await this.dropDown.click();
        const opcao = $(`-android uiautomator:new UiSelector().text(\"${txtOpcao}\")`);
        await opcao.click();
    }
    async validarOpcao(){
        return await this.dropDown.getText()
    }

    async selecionarSwitch(){
        await this.switchOption.click();

    }

}

 
export { FormPage }