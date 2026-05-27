import '../styles/Square.css';

export default function Square({ value, onClick, highlight }) {
  const cls = [
    'square',
    value === 'X' ? 'x-mark' : value === 'O' ? 'o-mark' : '',
    highlight ? 'highlight' : '',
    value ? 'taken' : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      className={cls}
      onClick={onClick}
      aria-label={value ? `Cell occupied by ${value}` : 'Empty cell'}
    >
      {value}
    </button>
  );
}
