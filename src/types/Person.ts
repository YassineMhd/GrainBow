export type Genre = 'Homme' | 'Femme' | 'Autre';

export interface Person {
  id: string;
  nom: string;
  prenom: string;
  dateNaissance: Date;
  genre: Genre;
  tailleCm: number;
}

export interface FilterOptions {
  searchText: string;
  genre: Genre | 'Tous';
  ageRange: string;
  sortBy: 'nom' | 'prenom' | 'age' | 'taille';
  sortOrder: 'asc' | 'desc';
}

export interface PersonContextType {
  persons: Person[];
  addPerson: (person: Omit<Person, 'id'>) => Promise<void>;
  updatePerson: (id: string, person: Omit<Person, 'id'>) => Promise<void>;
  deletePerson: (id: string) => Promise<void>;
  loading: boolean;
  error: string | null;
  clearError: () => void;
}
