import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

function Resultats() {
  const location = useLocation();
  const navigate = useNavigate();
  const { pseudonyme, meilleurScore } = useUser();
  const { score = 0, total = 0 } = location.state || {};

  // useMemo pour éviter de recalculer le pourcentage à chaque rendu
  const pourcentage = useMemo(() => {
    console.log('Calcul du pourcentage... (ne devrait s\'afficher qu\'une fois)');
    return total > 0 ? (score / total) * 100 : 0;
  }, [score, total]);

  // useMemo pour le message de félicitations
  const message = useMemo(() => {
    if (pourcentage >= 70) return { text: '🌟 Excellent ! 🌟', color: 'green' };
    if (pourcentage >= 40) return { text: '👍 Bon travail ! 👍', color: 'orange' };
    return { text: '💪 Continue à t\'entraîner ! 💪', color: 'red' };
  }, [pourcentage]);

  const handleRejouer = () => {
    navigate('/quiz');
  };

  const handleAccueil = () => {
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
      <h1>🏆 Résultats du Quiz</h1>
      
      <div style={{ 
        border: '1px solid #ccc', 
        borderRadius: '10px', 
        padding: '30px',
        marginTop: '30px',
        backgroundColor: '#f9f9f9'
      }}>
        <p><strong>👤 Joueur :</strong> {pseudonyme}</p>
        <p><strong>🎯 Score :</strong> {score} / {total}</p>
        <p><strong>📊 Pourcentage :</strong> {pourcentage.toFixed(1)}%</p>
        <p><strong>🏅 Meilleur score :</strong> {meilleurScore} / {total}</p>
        
        <p style={{ color: message.color, fontSize: '24px', marginTop: '20px' }}>
          {message.text}
        </p>
      </div>

      <div style={{ marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          onClick={handleRejouer}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          🔄 Rejouer
        </button>
        <button 
          onClick={handleAccueil}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          🏠 Accueil
        </button>
      </div>
    </div>
  );
}

export default Resultats;