import { useState } from "react";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = currentPlayer ? "X" : "O";
    checkWinner(newBoard);
    if (!newBoard.includes(null) && !winner) {
      setWinner("Draw");
    }
    setBoard(newBoard);
    setCurrentPlayer(!currentPlayer);
  };

  const checkWinner = (board) => {
    const wins = [
      [0, 1, 2],[3, 4, 5],[6, 7, 8],
      [0, 3, 6],[1, 4, 7],[2, 5, 8],
      [0, 4, 8],[2, 4, 6],
    ];

    for (let line of wins) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        return;
      }
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer(true);
    setWinner(null);
  };

  return (
    <div className="h-screen bg-indigo-900 w-full flex flex-col items-center justify-center">
      <h1 className="text-white text-5xl font-extrabold mb-6 drop-shadow-2xl">
        Tic Tac Toe Game
      </h1>

      <div className="text-white text-2xl mb-6">
        {winner === "Draw"
          ? "Draw!"
          : winner
          ? `Winner: ${winner}`
          : `Turn: ${currentPlayer ? "X" : "O"}`}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {board.map((value, index) => (
          <div
            key={index}
            className="bg-cyan-500 w-32 h-32 flex items-center justify-center rounded-2xl shadow-2xl cursor-pointer hover:scale-105 transform transition-all duration-300 text-4xl font-extrabold text-white"
            onClick={() => handleClick(index)}
          >
            {value}
          </div>
        ))}
      </div>

      <button
        className="px-10 py-5 bg-white text-purple-800 font-bold rounded-full shadow-lg hover:bg-purple-100 transition-colors duration-200 cursor-pointer text-xl"
        onClick={resetGame}
      >
        Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;
