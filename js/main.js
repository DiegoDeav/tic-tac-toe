document.addEventListener('DOMContentLoaded', () => {
    UI.bindCellClick(index => {
        if (Game.playCell(index)) {
            UI.render();
        }
    });

    UI.bindReset(() => {
        Game.reset();
        UI.render();
    });

    UI.render();
});
