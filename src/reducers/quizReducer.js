// État initial du quiz
export const initialState = {
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  reponsesUtilisateur: [],
  status: 'idle', // 'idle', 'started', 'finished'
};

// Fonction reducer
export function quizReducer(state, action) {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        ...state,
        questions: action.payload.questions,
        currentQuestionIndex: 0,
        score: 0,
        reponsesUtilisateur: [],
        status: 'started',
      };

    case 'ANSWER_QUESTION': {
      const { question, reponseChoisie } = action.payload;
      const estCorrecte = reponseChoisie === question.bonne_reponse;
      const nouveauScore = estCorrecte ? state.score + 1 : state.score;
      
      const nouvelleReponse = {
        questionId: question.id,
        reponseChoisie,
        estCorrecte,
      };

      const estDerniereQuestion = state.currentQuestionIndex + 1 >= state.questions.length;

      return {
        ...state,
        score: nouveauScore,
        reponsesUtilisateur: [...state.reponsesUtilisateur, nouvelleReponse],
        currentQuestionIndex: estDerniereQuestion ? state.currentQuestionIndex : state.currentQuestionIndex + 1,
        status: estDerniereQuestion ? 'finished' : state.status,
      };
    }

    case 'FINISH_QUIZ':
      return {
        ...state,
        status: 'finished',
      };

    case 'RESET_QUIZ':
      return {
        ...initialState,
      };

    default:
      return state;
  }
}