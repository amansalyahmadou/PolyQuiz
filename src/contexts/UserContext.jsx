/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  const [pseudonyme, setPseudonyme] = useState(null);
  const [meilleurScore, setMeilleurScore] = useState(0);

  const seConnecter = (nom) => {
    setPseudonyme(nom);
  };

  const sauvegarderMeilleurScore = (score) => {
    if (score > meilleurScore) {
      setMeilleurScore(score);
    }
  };

  const seDeconnecter = () => {
    setPseudonyme(null);
    setMeilleurScore(0);
  };

  return (
    <UserContext.Provider value={{ pseudonyme, meilleurScore, seConnecter, seDeconnecter, sauvegarderMeilleurScore }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}