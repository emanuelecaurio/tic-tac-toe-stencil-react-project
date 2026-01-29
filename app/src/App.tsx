import { useState, useCallback } from 'react';
import { TttBoard, TttSquare } from './components/stencil-generated/components';
import './App.scss';

// Prevent tree-shaking of TttSquare since it's used as a custom element inside TttBoard
const _unused = [TttSquare];

function App() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winningLine = result?.line || [];

  const handleSquareClick = useCallback((index: number) => {
    if (winner || squares[index]) {
      return;
    }

    const nextSquares = [...squares];
    nextSquares[index] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }, [squares, xIsNext, winner]);

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  const status = winner
    ? `Winner: ${winner}`
    : squares.every(Boolean)
      ? "It's a draw!"
      : `Next player: ${xIsNext ? 'X' : 'O'}`;

  return (
    <div className="game-container">
      <header className="game-header">
        <h1>Tic Tac Toe</h1>
        <p className="subtitle">Stencil + React + SCSS</p>
      </header>

      <main className="game-content">
        <div className={`status-badge ${winner ? 'has-winner' : ''}`}>
          {status}
        </div>

        <TttBoard
          squares={squares as string[]}
          winningLine={winningLine}
          disabled={!!winner}
          onSquareClick={(e: any) => {
            const index = typeof e.detail === 'number' ? e.detail : e.detail?.index;
            handleSquareClick(index);
          }}
        />

        <button className="reset-button" onClick={resetGame}>
          Reset Game
        </button>
      </main>

      <footer className="game-footer">
        Built with Stencil Web Components
      </footer>
    </div>
  );
}

export default App;
