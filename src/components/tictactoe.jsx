import React, { useEffect, useState } from "react";
import './tictactoe.css';

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [result, setResult] = useState('');
  const [winningLine, setWinningLine] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [gameMode, setGameMode] = useState('friend');
  const [difficulty, setDifficulty] = useState('easy');

  const winnerInfo = calculateWinner(board);
  const winner = winnerInfo?.winner;
  const isDraw = !winner && board.every(cell => cell !== null);
  const isComputerTurn = !isXNext && gameMode === 'computer';

  useEffect(() => {
    if (isComputerTurn && !winner && !isDraw) {
      const timeout = setTimeout(() => {
        const move = getComputerMove(board, difficulty);
        handleclick(move);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [isComputerTurn, board]);

  const handleclick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const nextWinner = calculateWinner(newBoard);
    if (nextWinner?.winner) {
      setResult(`Winner:${nextWinner.winner}`);
      setWinningLine(nextWinner.line);
      setScores((prev) => ({
        ...prev,
        [nextWinner.winner]: prev[nextWinner.winner] + 1
      }));
      setShowModal(true);
    } else if (newBoard.every(cell=> cell !==null)) {
      setResult("It's a Draw");
      setShowModal(true);
    }
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setShowModal(false);
    setResult('');
    setWinningLine([]);
  };

  const handleModeChange = (e)=> {
    setGameMode(e.target.value);
    handleReset();
  };

  const handleDifficultyChange = (e)=>{
    setDifficulty(e.target.value);
    handleReset();
  };

  const renderSquare = (index) => (
    <button className={`square ${winningLine.includes(index)?'highlight':''}`}
     onClick={() => handleclick(index)}
     >
      
      <span className="symbol">{board[index]}</span>
    </button>
  );

 return (
    <div className="game-container">
      <h1>Tic Tac Toe</h1>

      <div className="controls">
        <label>
          Mode:
          <select value={gameMode} onChange={handleModeChange}>
            <option value="friend">Play with Friend</option>
            <option value="computer">Play with Computer</option>
          </select>
        </label>

        {gameMode === 'computer' && (
          <label>
            Difficulty:
            <select value={difficulty} onChange={handleDifficultyChange}>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
            </select>
          </label>
        )}
      </div>

      <div className="scoreboard">
        <div>Score - X: {scores.X} | O: {scores.O}</div>
      </div>

      <div className="status">
        {winner ? `Winner: ${winner}`: isDraw ? "It's a Draw!" : `Next Player: ${isXNext ? 'X' : 'O'}`}
      </div>

      <div className="board">
        {[0, 1, 2].map((row) => (
          <div key={row} className="board-row">
            {renderSquare(row * 3)}
            {renderSquare(row * 3 + 1)}
            {renderSquare(row * 3 + 2)}
          </div>
        ))}
      </div>

      <button className="reset-button" onClick={handleReset}>
        Reset Game
      </button>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{result}</h2>
            <button className="modal-button" onClick={handleReset}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
};


function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function getComputerMove(board, difficulty) {
  const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);

  if (difficulty === 'easy') {
    return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  }

  if (difficulty === 'medium') {
    
    for (let mark of ['O', 'X']) {
      for (let i of emptyIndices) {
        const testBoard = [...board];
        testBoard[i] = mark;
        if (calculateWinner(testBoard)?.winner === mark) {
          return i;
        }
      }
    }
    return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  }

  
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

export default App;