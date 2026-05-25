
import { calculateWinner, isDraw } from './utils';

export const initialState = {
  history: [Array(9).fill(null)],
  currentMove: 0,
  scores: { X: 0, O: 0, Draws: 0 }
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'MAKE_MOVE': {
      const { index } = action.payload;
      const currentSquares = state.history[state.currentMove];
      
      //Prevent overwriting or moving if game is won
      if (currentSquares[index] || calculateWinner(currentSquares)) {
        return state;
      }

      const nextSquares = currentSquares.slice();
      const xIsNext = state.currentMove % 2 === 0;
      nextSquares[index] = xIsNext ? 'X' : 'O';

      const nextHistory = [...state.history.slice(0, state.currentMove + 1), nextSquares];
      
      //Check for win/draw to update scores
      let newScores = { ...state.scores };
      const winner = calculateWinner(nextSquares);
      if (winner) {
        newScores[winner] += 1;
      } else if (isDraw(nextSquares)) {
        newScores.Draws += 1;
      }

      return {
        ...state,
        history: nextHistory,
        currentMove: nextHistory.length - 1,
        scores: newScores
      };
    }

    case 'JUMP_TO': {
      return {
        ...state,
        currentMove: action.payload.step
      };
    }

    case 'RESET_BOARD': {
      return {
        ...state,
        history: [Array(9).fill(null)],
        currentMove: 0
      };
    }

    default:
      return state;
  }
}