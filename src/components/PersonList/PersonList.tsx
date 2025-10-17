import React, { useState, useCallback, useEffect } from 'react';
import { usePersonContext } from '../../context/PersonContext';
import type { Person } from '../../types/Person';
import PersonForm from '../PersonForm/PersonForm';
import PersonFilter from '../PersonFilter/PersonFilter';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import type { FilterOptions } from '../../types/Person';
import './PersonList.css';

const PersonList: React.FC = () => {
  const { persons, deletePerson, loading, error, clearError } = usePersonContext();
  const [showForm, setShowForm] = useState(false);
  const [editingPerson, setEditingPerson] = useState<Person | undefined>(undefined);
  const [filteredPersons, setFilteredPersons] = useState<Person[]>(persons);
  const [currentFilters, setCurrentFilters] = useState<FilterOptions | null>(null);

  const handleDelete = async (id: string, nom: string, prenom: string) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${prenom} ${nom} ?`)) {
      await deletePerson(id);
    }
  };

  const handleEdit = (person: Person) => {
    setEditingPerson(person);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingPerson(undefined);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingPerson(undefined);
  };

  const handleFilterChange = useCallback((filtered: Person[], filterOptions: FilterOptions) => {
    setFilteredPersons(filtered);
    setCurrentFilters(filterOptions);
  }, []);

  // Mettre à jour les personnes filtrées quand la liste des personnes change
  useEffect(() => {
    if (!currentFilters) {
      setFilteredPersons(persons);
    }
  }, [persons, currentFilters]);

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('fr-FR');
  };

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="person-list">
      {error && (
        <ErrorMessage error={error} onDismiss={clearError} />
      )}
      
      <div className="list-header">
        <h2>Annuaire des Personnes</h2>
        <button 
          className="btn btn-add"
          onClick={handleAdd}
          disabled={loading}
        >
          + Ajouter une personne
        </button>
      </div>
      
      <PersonFilter 
        persons={persons}
        onFilterChange={handleFilterChange}
      />
      
      {currentFilters && (
        <div className="results-info">
          <span className="results-count">
            {filteredPersons.length} personne{filteredPersons.length !== 1 ? 's' : ''} trouvée{filteredPersons.length !== 1 ? 's' : ''}
            {filteredPersons.length !== persons.length && (
              <span className="total-count"> sur {persons.length}</span>
            )}
          </span>
        </div>
      )}
      
      {persons.length === 0 ? (
        <p className="empty-list">Aucune personne dans l'annuaire</p>
      ) : filteredPersons.length === 0 ? (
        <div className="no-results">
          <p>Aucune personne ne correspond aux critères de recherche</p>
          <p className="no-results-hint">Essayez de modifier vos filtres</p>
        </div>
      ) : (
        <div className="person-grid">
          {filteredPersons.map((person) => (
            <div key={person.id} className="person-card">
              <div className="person-info">
                <h3>{person.prenom} {person.nom}</h3>
                <div className="person-details">
                  <p><strong>Date de naissance:</strong> {formatDate(person.dateNaissance)}</p>
                  <p><strong>Genre:</strong> {person.genre}</p>
                  <p><strong>Taille:</strong> {person.tailleCm} cm</p>
                </div>
              </div>
              
              <div className="person-actions">
                <button 
                  className="btn btn-edit"
                  onClick={() => handleEdit(person)}
                  disabled={loading}
                >
                  Modifier
                </button>
                <button 
                  className="btn btn-delete"
                  onClick={() => handleDelete(person.id, person.nom, person.prenom)}
                  disabled={loading}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {showForm && (
        <PersonForm 
          onClose={handleCloseForm}
          person={editingPerson}
          isEdit={!!editingPerson}
        />
      )}
    </div>
  );
};

export default PersonList;
