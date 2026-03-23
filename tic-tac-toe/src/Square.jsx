export default function Square({ value, isWinner, onSquareClick }) {
  let className = 'square'
  if (value) className += ` ${value.toLowerCase()}`
  if (isWinner) className += ' winner'

  return (
    <button className={className} onClick={onSquareClick}>
      {value}
    </button>
  )
}
