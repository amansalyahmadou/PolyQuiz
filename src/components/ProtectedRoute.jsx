import { Navigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

function ProtectedRoute({ children }) {
  const { pseudonyme } = useUser();

  if (!pseudonyme) {
    // Redirige vers la page d'accueil si non connecté
    return <Navigate to="/" replace />;
  }

  // Affiche le composant demandé si connecté
  return children;
}

export default ProtectedRoute;