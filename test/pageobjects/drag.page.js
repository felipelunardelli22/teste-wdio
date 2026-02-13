class DragPage {

    get dragMenu(){
        return $('~Drag')
    }
    async abrirDragMenu(){
          await this.dragMenu.click()
    }
}
export { DragPage }