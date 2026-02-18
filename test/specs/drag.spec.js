import { DragPage } from "../pageobjects/drag.page.js";
describe('Tela de formulario ', () => {

    const dragPage = new DragPage();

    beforeEach(async () => {

        await dragPage.abrirDragMenu();

    });

    it('Deve Arrastar a peça para o lugar certo', async () => {
        const peca_1 = await $('~drag-l1');
        const destino_1 = await $('~drop-l1');

        await peca_1.dragAndDrop(destino_1);
        await browser.pause(2000)
    });

    it.only('Deve montar o quebra-cabeça', async () => {

    // esquerda
    const esquerda_1 = await $('~drag-l1');
    const esquerda_destino_1 = await $('~drop-l1');
    const esquerda_2 = await $('~drag-l2');
    const esquerda_destino_2 = await $('~drop-l2');
    const esquerda_3 = await $('~drag-l3');
    const esquerda_destino_3 = await $('~drop-l3');

    // centro
    const centro_1 = await $('~drag-c1');
    const centro_destino_1 = await $('~drop-c1'); 
    const centro_2 = await $('~drag-c2');
    const centro_destino_2 = await $('~drop-c2'); 
    const centro_3 = await $('~drag-c3');
    const centro_destino_3 = await $('~drop-c3');   

    // direita
    const direta_1 = await $('~drag-r1');
    const direita_destino_1 = await $('~drop-r1');
    const direta_2 = await $('~drag-r2'); 
    const direita_destino_2 = await $('~drop-r2');
    const direta_3 = await $('~drag-r3'); 
    const direita_destino_3 = await $('~drop-r3');

    // executar
    await esquerda_1.dragAndDrop(esquerda_destino_1);
    await centro_1.dragAndDrop(centro_destino_1);
    await direta_1.dragAndDrop(direita_destino_1);
    await esquerda_2.dragAndDrop(esquerda_destino_2);
    await centro_2.dragAndDrop(centro_destino_2);
    await direta_2.dragAndDrop(direita_destino_2);
    await esquerda_3.dragAndDrop(esquerda_destino_3);
    await centro_3.dragAndDrop(centro_destino_3);
    await direta_3.dragAndDrop(direita_destino_3);



    const mensagem = await $('android=new UiSelector().text("Congratulations")');
    await expect(mensagem).toBeDisplayed();

});

});