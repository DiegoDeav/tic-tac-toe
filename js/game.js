const Game = (() => {
    const WINNING_COMBINATIONS = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    const board = Array(9).fill(null);
    let currentPlayer = 'X';
    let winner = null;
    let isGameOver = false;

    function reset() {
        board.fill(null);
        currentPlayer = 'X';
        winner = null;
        isGameOver = false;
    }

    function playCell(index) {
        if (isGameOver || board[index]) {
            return false;
        }

        board[index] = currentPlayer;
        winner = calculateWinner();

        if (winner || isBoardFull()) {
            isGameOver = true;
        } else {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        }

        return true;
    }

    function calculateWinner() {
        for (const [a, b, c] of WINNING_COMBINATIONS) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }

        return null;
    }

    function isBoardFull() {
        return board.every(cell => cell !== null);
    }

    function getState() {
        return {
            board: [...board],
            currentPlayer,
            winner,
            isGameOver,
            isDraw: !winner && isBoardFull()
        };
    }

    reset();

    return {
        reset,
        playCell,
        getState
    };
})();

window.Game = Game;
