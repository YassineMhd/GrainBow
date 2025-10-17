import type { Person, FilterOptions } from '../types/Person';

export const calculateAge = (birthDate: Date): number => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};


export const filterByText = (persons: Person[], searchText: string): Person[] => {
  if (!searchText.trim()) return persons;
  
  const searchLower = searchText.toLowerCase().trim();
  return persons.filter(person => 
    person.nom.toLowerCase().includes(searchLower) ||
    person.prenom.toLowerCase().includes(searchLower) ||
    `${person.prenom} ${person.nom}`.toLowerCase().includes(searchLower)
  );
};


export const filterByGenre = (persons: Person[], genre: FilterOptions['genre']): Person[] => {
  if (genre === 'Tous') return persons;
  return persons.filter(person => person.genre === genre);
};


export const filterByAge = (persons: Person[], ageRange: string): Person[] => {
  if (ageRange === 'Tous') return persons;
  
  return persons.filter(person => {
    const age = calculateAge(person.dateNaissance);
    switch (ageRange) {
      case '18-25':
        return age >= 18 && age <= 25;
      case '26-35':
        return age >= 26 && age <= 35;
      case '36-45':
        return age >= 36 && age <= 45;
      case '46-60':
        return age >= 46 && age <= 60;
      case '60+':
        return age > 60;
      default:
        return true;
    }
  });
};

// Fonction de tri
export const sortPersons = (persons: Person[], sortBy: FilterOptions['sortBy'], sortOrder: FilterOptions['sortOrder']): Person[] => {
  return [...persons].sort((a, b) => {
    let valueA: string | number;
    let valueB: string | number;

    switch (sortBy) {
      case 'nom':
        valueA = a.nom.toLowerCase();
        valueB = b.nom.toLowerCase();
        break;
      case 'prenom':
        valueA = a.prenom.toLowerCase();
        valueB = b.prenom.toLowerCase();
        break;
      case 'age':
        valueA = calculateAge(a.dateNaissance);
        valueB = calculateAge(b.dateNaissance);
        break;
      case 'taille':
        valueA = a.tailleCm;
        valueB = b.tailleCm;
        break;
      default:
        valueA = a.nom.toLowerCase();
        valueB = b.nom.toLowerCase();
    }

    if (valueA < valueB) {
      return sortOrder === 'asc' ? -1 : 1;
    }
    if (valueA > valueB) {
      return sortOrder === 'asc' ? 1 : -1;
    }
    return 0;
  });
};

// Fonction principale qui applique tous les filtres
export const applyAllFilters = (persons: Person[], filters: FilterOptions): Person[] => {
  let filtered = persons;
  
  // Appliquer les filtres dans l'ordre
  filtered = filterByText(filtered, filters.searchText);
  filtered = filterByGenre(filtered, filters.genre);
  filtered = filterByAge(filtered, filters.ageRange);
  
  // Appliquer le tri
  filtered = sortPersons(filtered, filters.sortBy, filters.sortOrder);
  
  return filtered;
};
