import React from 'react';
import type { Person, FilterOptions, Genre } from '../../types/Person';
import { usePersonFilter } from '../../hooks/usePersonFilter';
import './PersonFilter.css';

interface PersonFilterProps {
  persons: Person[];
  onFilterChange: (filteredPersons: Person[], filterOptions: FilterOptions) => void;
}

const PersonFilter: React.FC<PersonFilterProps> = ({ persons, onFilterChange }) => {
  const {
    searchInput,
    setSearchInput,
    setGenre,
    setAgeRange,
    setSortByAndOrder,
    resetFilters,
    hasActiveFilters,
    filters
  } = usePersonFilter(persons, onFilterChange);


  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setGenre(e.target.value as Genre | 'Tous');
  };

  const handleAgeRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAgeRange(e.target.value);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortOrder] = e.target.value.split('-') as [FilterOptions['sortBy'], FilterOptions['sortOrder']];
    setSortByAndOrder(sortBy, sortOrder);
  };

  return (
    <div className="person-filter">
      <div className="filter-row">
  
        <div className="search-container">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Rechercher par nom ou prénom..."
              value={searchInput}
              onChange={handleSearchChange}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        <div className="filter-group">
          <label htmlFor="genre-filter">Genre :</label>
          <select
            id="genre-filter"
            value={filters.genre}
            onChange={handleGenreChange}
            className="filter-select"
          >
            <option value="Tous">Tous</option>
            <option value="Homme">Homme</option>
            <option value="Femme">Femme</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="age-filter">Âge :</label>
          <select
            id="age-filter"
            value={filters.ageRange}
            onChange={handleAgeRangeChange}
            className="filter-select"
          >
            <option value="Tous">Tous</option>
            <option value="18-25">18-25 ans</option>
            <option value="26-35">26-35 ans</option>
            <option value="36-45">36-45 ans</option>
            <option value="46-60">46-60 ans</option>
            <option value="60+">60+ ans</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-filter">Trier par :</label>
          <select
            id="sort-filter"
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onChange={handleSortChange}
            className="filter-select"
          >
            <option value="nom-asc">Nom (A-Z)</option>
            <option value="nom-desc">Nom (Z-A)</option>
            <option value="prenom-asc">Prénom (A-Z)</option>
            <option value="prenom-desc">Prénom (Z-A)</option>
            <option value="age-asc">Âge (croissant)</option>
            <option value="age-desc">Âge (décroissant)</option>
            <option value="taille-asc">Taille (croissant)</option>
            <option value="taille-desc">Taille (décroissant)</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="reset-filters-btn"
            title="Réinitialiser les filtres"
          >
            ✕ Effacer
          </button>
        )}
      </div>
    </div>
  );
};

export default PersonFilter;
