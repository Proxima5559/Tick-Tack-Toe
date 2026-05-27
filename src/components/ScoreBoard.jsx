import '../styles/ScoreBoard.css';

export default function ScoreBoard({ scores }) {
  return (
    <div className="scoreboard">
      <div className="score-card x">
        <div className="score-label">Player X</div>
        <div className="score-value">{scores.X}</div>
      </div>
      <div className="score-card tie">
        <div className="score-label">Ties</div>
        <div className="score-value">{scores.ties}</div>
      </div>
      <div className="score-card o">
        <div className="score-label">Player O</div>
        <div className="score-value">{scores.O}</div>
      </div>
    </div>
  );
}
