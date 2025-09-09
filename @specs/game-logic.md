cat > @specs/game-logic.md << 'EOF'
# Tic Tac Toe Game Logic Specifications

## Game State Structure
```javascript
{
  board: [0,0,0,0,0,0,0,0,0], // 0=empty, 1=X, 2=O
  currentPlayer: 1,           // 1=X, 2=O  
  gameStatus: 'playing',      // 'playing', 'won', 'draw'
  winner: null                // null, 1, or 2
}