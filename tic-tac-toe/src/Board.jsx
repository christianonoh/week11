import Square from './Square'
import { calculateWinner, getStatus } from './utils'

export default function Board({ xIsNext, squares, onPlay }) {
  const result = calculateWinner(squares)
  const winLine = result ? result.line : []

  function handleClick(i) {
    if (result || squares[i]) return
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    onPlay(nextSquares)
  }

  const status = getStatus(squares, xIsNext)

  return (
    <>
      <div className="status">{status}</div>
      <div className="board">
        {squares.map((sq, i) => (
          <Square
            key={i}
            value={sq}
            isWinner={winLine.includes(i)}
            onSquareClick={() => handleClick(i)}
          />
        ))}
      </div>
    </>
  )
}
