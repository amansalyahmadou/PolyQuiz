import { useReducer, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import useFetch from '../hooks/useFetch';
import { quizReducer, initialState } from '../reducers/quizReducer';

function Quiz() {
  const navigate = useNavigate();
  const { data: questions, loading, error } = useFetch('/questions.json');
  const { pseudonyme, sauvegarderMeilleurScore } = useUser();
  const [state, dispatch] = useReducer(quizReducer, initialState);
  
  // useRef pour stocker l'intervalle du chronomètre (pas de re-rendu)
  const intervalRef = useRef(null);
  const [tempsRestant, setTempsRestant] = useReducer((state, action) => {
    if (action.type === 'DECREMENT') return state - 1;
    if (action.type === 'SET') return action.payload;
    return state;
  }, 60);

  // Démarrer le quiz quand les questions sont chargées
  useEffect(() => {
    if (questions && questions.length > 0 && state.status === 'idle') {
      dispatch({ type: 'START_QUIZ', payload: { questions } });
      setTempsRestant({ type: 'SET', payload: 60 });
    }
  }, [questions, state.status]);

  // Démarrer le chronomètre
  useEffect(() => {
    if (state.status === 'started' && tempsRestant > 0) {
      intervalRef.current = setInterval(() => {
        setTempsRestant({ type: 'DECREMENT' });
      }, 1000);
    }

    // Nettoyage de l'intervalle
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [state.status, tempsRestant]);

  // Vérifier si le temps est écoulé
  useEffect(() => {
    if (tempsRestant === 0 && state.status === 'started') {
      // Nettoyer l'intervalle
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      // Finir le quiz
      dispatch({ type: 'FINISH_QUIZ' });
    }
  }, [tempsRestant, state.status]);

  // Rediriger vers les résultats quand le quiz est terminé
  useEffect(() => {
    if (state.status === 'finished') {
      // Nettoyer l'intervalle
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      sauvegarderMeilleurScore(state.score);
      navigate('/resultats', { 
        state: { 
          score: state.score, 
          total: state.questions.length, 
          reponses: state.reponsesUtilisateur,
          tempsEcoule: true 
        } 
      });
    }
  }, [state.status, state.score, state.questions.length, state.reponsesUtilisateur, navigate, sauvegarderMeilleurScore]);

  const handleAnswer = (reponseChoisie) => {
    const currentQuestion = state.questions[state.currentQuestionIndex];
    dispatch({
      type: 'ANSWER_QUESTION',
      payload: { question: currentQuestion, reponseChoisie },
    });
  };

  if (loading) return <h2>⏳ Chargement des questions...</h2>;
  if (error) return <h2>❌ Erreur : {error}</h2>;
  if (state.status !== 'started') return <h2>⏳ Préparation du quiz...</h2>;

  const currentQuestion = state.questions[state.currentQuestionIndex];
  const progress = ((state.currentQuestionIndex + 1) / state.questions.length) * 100;

  // Formater le temps (mm:ss)
  const minutes = Math.floor(tempsRestant / 60);
  const secondes = tempsRestant % 60;
  const tempsFormate = `${minutes}:${secondes < 10 ? '0' : ''}${secondes}`;

  // Couleur du chronomètre
  const tempsColor = tempsRestant <= 10 ? 'red' : tempsRestant <= 30 ? 'orange' : 'green';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>👤 {pseudonyme}</span>
          <span>⏱️ <span style={{ color: tempsColor, fontWeight: 'bold' }}>{tempsFormate}</span></span>
          <span>📊 Score: {state.score} / {state.questions.length}</span>
        </div>
        <div style={{ 
          width: '100%', 
          height: '10px', 
          backgroundColor: '#e0e0e0', 
          borderRadius: '5px',
          overflow: 'hidden'
        }}>
          <div style={{ 
            width: `${progress}%`, 
            height: '100%', 
            backgroundColor: '#4CAF50',
            transition: 'width 0.3s ease'
          }} />
        </div>
        <p style={{ textAlign: 'center', marginTop: '5px' }}>
          Question {state.currentQuestionIndex + 1} / {state.questions.length}
        </p>
      </div>

      <div style={{ 
        border: '1px solid #ccc', 
        borderRadius: '10px', 
        padding: '30px',
        backgroundColor: '#f9f9f9'
      }}>
        <h2 style={{ marginBottom: '30px' }}>{currentQuestion.libelle}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              style={{
                padding: '15px',
                fontSize: '16px',
                textAlign: 'left',
                backgroundColor: 'white',
                border: '1px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#e0e0e0';
                e.target.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'white';
                e.target.style.transform = 'scale(1)';
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Quiz;