import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Person, PersonContextType } from '../types/Person';

const initialPersons: Person[] = [
  {
    id: '1',
    nom: 'Rousselle',
    prenom: 'Arnaud',
    dateNaissance: new Date('1987-01-01'),
    genre: 'Homme',
    tailleCm: 180
  },
  {
    id: '2',
    nom: 'Louis',
    prenom: 'Morgane',
    dateNaissance: new Date('1988-01-01'),
    genre: 'Femme',
    tailleCm: 180
  },
  {
    id: '3',
    nom: 'Karbali',
    prenom: 'Mehdi',
    dateNaissance: new Date('1980-01-01'),
    genre: 'Homme',
    tailleCm: 180
  },
  {
    id: '4',
    nom: 'Mouhoud',
    prenom: 'Yassine',
    dateNaissance: new Date('1995-01-01'),
    genre: 'Homme',
    tailleCm: 176
  },
  {
    id: '5',
    nom: 'Dumont',
    prenom: 'Leo',
    dateNaissance: new Date('1990-01-01'),
    genre: 'Autre',
    tailleCm: 170
  }

];

const PersonContext = createContext<PersonContextType | undefined>(undefined);

// Simulation d'API avec délai asynchrone
const simulateApiCall = (delay: number = 500): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), delay);
  });
};

interface PersonProviderProps {
  children: ReactNode;
}

export const PersonProvider: React.FC<PersonProviderProps> = ({ children }) => {
  const [persons, setPersons] = useState<Person[]>(initialPersons);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const addPerson = async (personData: Omit<Person, 'id'>): Promise<void> => {
    setLoading(true);
    setError(null)

    try {
      // Simulation d'échec réseau (10% de chance)
      if (Math.random() < 0.1) {
        throw new Error('Erreur réseau : Impossible d ajouter la personne');
      }

      await simulateApiCall();

      const newPerson: Person = {
        ...personData,
        id: Date.now().toString()
      };

      setPersons(prev => [...prev, newPerson]);
      setLoading(false);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      setLoading(false);
    }
  };


  const updatePerson = async (id: string, personData: Omit<Person, 'id'>): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      // Simulation d'échec réseau (10% de chance)
      if (Math.random() < 0.1) {
        throw new Error('Erreur réseau : Impossible de modifier la personne');
      }

      await simulateApiCall();

      setPersons(prev =>
        prev.map(person =>
          person.id === id ? { ...personData, id } : person
        )
      );
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      setLoading(false);
    }
  };

  const deletePerson = async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      // Simulation d'échec réseau (10% de chance)
      if (Math.random() < 0.1) {
        throw new Error('Erreur réseau : Impossible de supprimer la personne');
      }

      await simulateApiCall();

      setPersons(prev => prev.filter(person => person.id !== id));
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      setLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const contextValue: PersonContextType = {
    persons,
    addPerson,
    updatePerson,
    deletePerson,
    loading,
    error,
    clearError
  };

  return (
    <PersonContext.Provider value={contextValue}>
      {children}
    </PersonContext.Provider>
  );
};

export const usePersonContext = (): PersonContextType => {
  const context = useContext(PersonContext);
  if (!context) {
    throw new Error('usePersonContext doit etre utilisé dans un PersonProvider');
  }
  return context;
};
