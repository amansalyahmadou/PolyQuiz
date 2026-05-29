import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import useFetch from '../hooks/useFetch';

function Home() {
  const navigate = useNavigate();
  const { data, loading, error } = useFetch('/questions.json');
  const { pseudonyme, seConnecter, meilleurScore } = useUser();
  const [nomInput, setNomInput] = useState('');

  const handleConnexion = (e) => {
    e.preventDefault();
    if (nomInput.trim()) {
      seConnecter(nomInput.trim());
      navigate('/quiz'); // Redirige vers le quiz après connexion
    }
  };

  if (loading) return <h2>⏳ Chargement...</h2>;
  if (error) return <h2>❌ Erreur : {error}</h2>;

  if (!pseudonyme) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>🏆 PolyQuiz</h1>
        <form onSubmit={handleConnexion}>
          <input
            type="text"
            placeholder="Entrez votre pseudo"
            value={nomInput}
            onChange={(e) => setNomInput(e.target.value)}
            style={{ padding: '10px', fontSize: '16px', marginRight: '10px' }}
          />
          <button type="submit" style={{ padding: '10px 20px', fontSize: '16px' }}>
            Jouer
          </button>
        </form>
        <p>📚 {data?.length} questions disponibles</p>
      </div>
    );
  }

  return (
    <div>
      <h1>🏆 PolyQuiz</h1>
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <p><strong>👤 Pseudo :</strong> {pseudonyme}</p>
        <p><strong>🏅 Meilleur score :</strong> {meilleurScore}</p>
        <p><strong>📚 Questions :</strong> {data?.length}</p>
      </div>
      <button onClick={() => navigate('/quiz')}>▶️ Commencer le quiz</button>
      <button onClick={() => window.location.reload()} style={{ marginLeft: '10px' }}>🔄 Changer de pseudo</button>
    </div>
  );
}

export default Home;