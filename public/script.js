class TicTacToe {
    constructor() {
        this.board = Array(9).fill(0); // 0 = empty, 1 = X, 2 = O
        this.currentPlayer = 1; // 1 = X, 2 = O
        this.gameStatus = 'playing'; // 'playing', 'won', 'draw'
        this.winner = null;
        
        this.initializeGame();
    }

    initializeGame() {
        this.boardElement = document.getElementById('game-board');
        this.currentPlayerElement = document.getElementById('current-player');
        this.gameStatusElement = document.getElementById('game-status');
        this.resetButton = document.getElementById('reset-button');

        this.addEventListeners();
        this.updateDisplay();
    }

    addEventListeners() {
        this.boardElement.addEventListener('click', (e) => {
            if (e.target.classList.contains('cell')) {
                const index = parseInt(e.target.dataset.index);
                this.makeMove(index);
            }
        });

        this.resetButton.addEventListener('click', () => {
            this.resetGame();
        });
    }

    makeMove(index) {
        if (this.gameStatus !== 'playing' || this.board[index] !== 0) {
            return false;
        }

        this.board[index] = this.currentPlayer;
        this.checkGameEnd();
        
        if (this.gameStatus === 'playing') {
            this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        }

        this.updateDisplay();
        return true;
    }

    checkGameEnd() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                this.gameStatus = 'won';
                this.winner = this.board[a];
                this.highlightWinningCells(pattern);
                return;
            }
        }

        if (!this.board.includes(0)) {
            this.gameStatus = 'draw';
        }
    }

    highlightWinningCells(pattern) {
        pattern.forEach(index => {
            const cell = this.boardElement.children[index];
            cell.classList.add('winner-highlight');
        });
    }

    updateDisplay() {
        // Update board cells
        this.boardElement.querySelectorAll('.cell').forEach((cell, index) => {
            cell.textContent = this.getCellDisplayValue(this.board[index]);
            cell.className = 'cell';
            
            if (this.board[index] === 1) cell.classList.add('x');
            else if (this.board[index] === 2) cell.classList.add('o');
            
            if (this.gameStatus !== 'playing' || this.board[index] !== 0) {
                cell.classList.add('disabled');
            }
        });

        // Update current player display
        this.currentPlayerElement.textContent = this.currentPlayer === 1 ? 'X' : 'O';

        // Update game status
        if (this.gameStatus === 'won') {
            const winnerSymbol = this.winner === 1 ? 'X' : 'O';
            this.gameStatusElement.textContent = `Player ${winnerSymbol} Wins!`;
            this.gameStatusElement.style.color = '#2ecc71';
            this.gameStatusElement.style.fontWeight = 'bold';
        } else if (this.gameStatus === 'draw') {
            this.gameStatusElement.textContent = "It's a Draw!";
            this.gameStatusElement.style.color = '#f39c12';
            this.gameStatusElement.style.fontWeight = 'bold';
        } else {
            this.gameStatusElement.textContent = 'Game in progress';
            this.gameStatusElement.style.color = '#666';
            this.gameStatusElement.style.fontWeight = 'normal';
        }
    }

    getCellDisplayValue(value) {
        switch (value) {
            case 1: return 'X';
            case 2: return 'O';
            default: return '';
        }
    }

    resetGame() {
        this.board = Array(9).fill(0);
        this.currentPlayer = 1;
        this.gameStatus = 'playing';
        this.winner = null;
        
        // Remove winner highlights
        this.boardElement.querySelectorAll('.winner-highlight').forEach(cell => {
            cell.classList.remove('winner-highlight');
        });
        
        this.updateDisplay();
    }

    getGameState() {
        return {
            board: [...this.board],
            currentPlayer: this.currentPlayer,
            gameStatus: this.gameStatus,
            winner: this.winner
        };
    }
}

// Initialize the game when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new TicTacToe();
});