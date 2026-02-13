class SwipePage {

    // Getter do elemento
    get swipeMenu() {
        return $('~Swipe') // accessibility id no Appium
    }

    // Método para clicar
    async abrirSwipeMenu() {
        await this.swipeMenu.click()
    }
}

export{SwipePage}
