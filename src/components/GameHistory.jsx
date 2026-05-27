import { memo, useEffect, useRef } from 'react';
import '../styles/GameHistory.css';

const GameHistory = ({ history, currentMove, jumpTo }) => {
  const activeRef = useRef(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [currentMove]);

  return (
    <div className="history-panel">
      <h2 className="history-title">Move History</h2>
      <ol className="history-list">
        {history.map((_, move) => {
          const isActive = move === currentMove;
          return (
            <li key={move} ref={isActive ? activeRef : null}>
              <button
                className={`hist-btn${isActive ? ' active' : ''}`}
                onClick={() => jumpTo(move)}
              >
                <span className="move-num">{move === 0 ? '—' : move}</span>
                {move === 0 ? 'Start of game' : `Move #${move}`}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default memo(GameHistory);
