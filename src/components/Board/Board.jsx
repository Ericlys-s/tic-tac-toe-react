import { useState } from "react";
import Square from "../Square/Square.jsx";
import { calculateWinner } from "../../utils/game.js";
import "./Board.css";

// Board é o dono do estado da partida e das regras do jogo.
function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);
  const gameFinished = Boolean(winner) || isDraw;

  function handleSquareClick(index) {
    // Jogada inválida: casa ocupada ou partida encerrada.
    // Retorna sem alterar o tabuleiro e sem alternar o jogador.
    if (squares[index] || gameFinished) return;

    // Imutabilidade: copia o array antes de alterar.
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "X" : "O";

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (winner) {
    status = `Vencedor: ${winner}`;
  } else if (isDraw) {
    status = "Empate";
  } else {
    status = `Próximo jogador: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <>
      <div
        className={`status ${gameFinished ? "status-finished" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status}
      </div>

      <div className="board" role="group" aria-label="Tabuleiro do jogo da velha">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            index={index}
            onClick={() => handleSquareClick(index)}
          />
        ))}
      </div>

      <button className="reset-button" type="button" onClick={handleNewGame}>
        Novo Jogo
      </button>
    </>
  );
}

export default Board;
