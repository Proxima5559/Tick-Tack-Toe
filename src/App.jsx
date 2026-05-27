import { useState, useCallback } from 'react';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';
import GameHistory from './components/GameHistory';
import './App.css';

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  if (squares.every(Boolean)) return { winner: 'tie', line: [] };
  return null;
}

const EMPTY_BOARD = Array(9).fill(null);

export default function App() {
  const [history, setHistory] = useState([EMPTY_BOARD]);
  const [currentMove, setCurrentMove] = useState(0);
  const [scores, setScores] = useState({ X: 0, O: 0, ties: 0 });

  const board = history[currentMove];
  const xIsNext = currentMove % 2 === 0;
  const result = calculateWinner(board);

  const statusClass = result
    ? result.winner === 'tie' ? 'tie' : 'winner'
    : xIsNext ? 'x-turn' : 'o-turn';

  const statusText = result
    ? result.winner === 'tie' ? 'Draw!' : `Player ${result.winner} wins!`
    : `${xIsNext ? 'X' : 'O'}'s turn`;

  const handleClick = useCallback((i) => {
    if (board[i] || result) return;
    const newBoard = board.slice();
    newBoard[i] = xIsNext ? 'X' : 'O';
    const newHistory = history.slice(0, currentMove + 1).concat([newBoard]);
    setHistory(newHistory);
    setCurrentMove(newHistory.length - 1);

    const newResult = calculateWinner(newBoard);
    if (newResult) {
      setScores(prev => ({
        ...prev,
        ...(newResult.winner === 'tie'
          ? { ties: prev.ties + 1 }
          : { [newResult.winner]: prev[newResult.winner] + 1 }),
      }));
    }
  }, [board, result, xIsNext, history, currentMove]);

  const jumpTo = useCallback((move) => {
    setCurrentMove(move);
  }, []);

  const resetGame = useCallback(() => {
    setHistory([EMPTY_BOARD]);
    setCurrentMove(0);
  }, []);

  return (
    <div className="app">
      <h1 className="app-title">
        <span className="x-letter">X</span>
        {' · Tic Tac Toe · '}
        <span className="o-letter">O</span>
      </h1>
      <div className="game-container">
        <div className="left">
          <ScoreBoard scores={scores} />
          <div className={`status ${statusClass}`}>{statusText}</div>
          <Board
            squares={board}
            onClick={handleClick}
            highlight={result?.line ?? []}
          />
          <button className="reset-button" onClick={resetGame}>New Game</button>
        </div>
        <div className="right">
          <GameHistory
            history={history}
            currentMove={currentMove}
            jumpTo={jumpTo}
          />
        </div>
      </div>
    </div>
  );
}
