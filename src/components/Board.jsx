import { memo } from 'react';
import Square from './Square';
import '../styles/Board.css';

const Board = ({ squares, onClick, highlight }) => (
  <div className="board" role="grid" aria-label="Tic Tac Toe board">
    {squares.map((value, i) => (
      <Square
        key={i}
        value={value}
        onClick={() => onClick(i)}
        highlight={highlight.includes(i)}
      />
    ))}
  </div>
);

export default memo(Board);
