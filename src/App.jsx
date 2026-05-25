import { useReducer } from 'react';
import { gameReducer, initialState } from './reducer';
import { calculateWinner, isDraw } from './utils';
import './App.css';

function Square({ value, onClick }) {
  return (
    <button className={`square ${value ? 'filled' : ''}`} onClick={onClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  const winner = calculateWinner(squares);
  const draw = isDraw(squares);

  let status;
  if (winner) {
    status = `Winner: ${winner} `;
  } else if (draw) {
    status = "Draw! ";
  } else {
    status = `Next Player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="board-container">
      <div className={`status ${winner ? 'winner-text' : ''}`}>{status}</div>
      <div className="board">
        {squares.map((square, i) => (
          <Square key={i} value={square} onClick={() => onPlay(i)} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const xIsNext = state.currentMove % 2 === 0;
  const currentSquares = state.history[state.currentMove];

  const handlePlay = (index) => {
    dispatch({ type: 'MAKE_MOVE', payload: { index } });
  };

  const jumpTo = (step) => {
    dispatch({ type: 'JUMP_TO', payload: { step } });
  };

  const resetGame = () => {
    dispatch({ type: 'RESET_BOARD' });
  };

  return (
    <div className="game-wrapper">
      <header>
        <h1>React HQ TicTacToe</h1>
        <div className="scoreboard">
          <div className="score-card">X Wins: {state.scores.X}</div>
          <div className="score-card">Draws: {state.scores.Draws}</div>
          <div className="score-card">O Wins: {state.scores.O}</div>
        </div>
      </header>

      <div className="game">
        <div className="game-board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
          <button className="reset-btn" onClick={resetGame}>Restart Game</button>
        </div>

        <div className="game-info">
          <h3>Time Travel History</h3>
          <ol className="history-list">
            {state.history.map((_, move) => {
              const description = move > 0 ? `Go to move #${move}` : 'Go to game start';
              return (
                <li key={move}>
                  <button 
                    className={move === state.currentMove ? 'active-move' : ''} 
                    onClick={() => jumpTo(move)}
                  >
                    {description}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}