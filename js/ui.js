const UI = (() => {
    const cellButtons = Array.from(document.querySelectorAll('[data-cell]'));
    const statusText = document.getElementById('statusText');
    const resetButton = document.getElementById('resetButton');

    function render() {
        const { board, currentPlayer, winner, isGameOver, isDraw } = Game.getState();

        cellButtons.forEach((button, index) => {
            button.textContent = board[index] || '';
            button.disabled = Boolean(board[index]) || isGameOver;
        });

        if (winner) {
            statusText.textContent = `Ganador: ${winner}!`;
        } else if (isDraw) {
            statusText.textContent = 'Empate: nadie gana.';
        } else {
            statusText.textContent = `Turno actual: ${currentPlayer}`;
        }
    }

    function bindCellClick(onCellClick) {
        cellButtons.forEach((button, index) => {
            button.addEventListener('click', () => {
                onCellClick(index);
            });
        });
    }

    function bindReset(onReset) {
        resetButton.addEventListener('click', onReset);
    }

    return {
        render,
        bindCellClick,
        bindReset
    };
})();

window.UI = UI;
