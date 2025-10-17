import { useState, useEffect, useCallback } from 'react';
import type { Person, FilterOptions } from '../types/Person';
import { applyAllFilters } from '../utils/filterUtils';

interface UsePersonFilterReturn {
  filters: FilterOptions;
  searchInput: string;
  filteredPersons: Person[];
  setSearchInput: (value: string) => void;
  setGenre: (genre: FilterOptions['genre']) => void;
  setAgeRange: (ageRange: string) => void;
  setSortBy: (sortBy: FilterOptions['sortBy']) => void;
  setSortOrder: (sortOrder: FilterOptions['sortOrder']) => void;
  setSortByAndOrder: (sortBy: FilterOptions['sortBy'], sortOrder: FilterOptions['sortOrder']) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;
}

const initialFilters: FilterOptions = {
  searchText: '',
  genre: 'Tous',
  ageRange: 'Tous',
  sortBy: 'nom',
  sortOrder: 'asc'
};

export const usePersonFilter = (
  persons: Person[],
  onFilterChange?: (filteredPersons: Person[], filters: FilterOptions) => void
): UsePersonFilterReturn => {
  const [filters, setFilters] = useState<FilterOptions>(initialFilters);
  const [searchInput, setSearchInput] = useState('');
  const [filteredPersons, setFilteredPersons] = useState<Person[]>(persons);

  // Debounce pour la recherche
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setFilters(prev => ({ ...prev, searchText: searchInput }));
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchInput]);

  // Appliquer les filtres à chaque changement
  useEffect(() => {
    const filtered = applyAllFilters(persons, filters);
    setFilteredPersons(filtered);
    
    // Notifier le parent si une callback est fournie
    if (onFilterChange) {
      onFilterChange(filtered, filters);
    }
  }, [filters, persons, onFilterChange]);

  // Fonctions pour mettre à jour les filtres
  const setGenre = useCallback((genre: FilterOptions['genre']) => {
    setFilters(prev => ({ ...prev, genre }));
  }, []);

  const setAgeRange = useCallback((ageRange: string) => {
    setFilters(prev => ({ ...prev, ageRange }));
  }, []);

  const setSortBy = useCallback((sortBy: FilterOptions['sortBy']) => {
    setFilters(prev => ({ ...prev, sortBy }));
  }, []);

  const setSortOrder = useCallback((sortOrder: FilterOptions['sortOrder']) => {
    setFilters(prev => ({ ...prev, sortOrder }));
  }, []);

  const setSortByAndOrder = useCallback((sortBy: FilterOptions['sortBy'], sortOrder: FilterOptions['sortOrder']) => {
    setFilters(prev => ({ ...prev, sortBy, sortOrder }));
  }, []);

  const resetFilters = useCallback(() => {
    setSearchInput('');
    setFilters(initialFilters);
  }, []);

  // Vérifier s'il y a des filtres actifs
  const hasActiveFilters = Boolean(searchInput) || 
    filters.genre !== 'Tous' || 
    filters.ageRange !== 'Tous' || 
    filters.sortBy !== 'nom' || 
    filters.sortOrder !== 'asc';

  return {
    filters,
    searchInput,
    filteredPersons,
    setSearchInput,
    setGenre,
    setAgeRange,
    setSortBy,
    setSortOrder,
    setSortByAndOrder,
    resetFilters,
    hasActiveFilters
  };
};
