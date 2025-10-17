import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { usePersonContext } from '../../context/PersonContext';
import type { Person, Genre } from '../../types/Person';
import './PersonForm.css';

interface PersonFormValues {
  nom: string;
  prenom: string;
  dateNaissance: string;
  genre: Genre | '';
  tailleCm: string;
}

interface PersonFormErrors {
  nom?: string;
  prenom?: string;
  dateNaissance?: string;
  genre?: string;
  tailleCm?: string;
}

interface PersonFormProps {
  onClose: () => void;
  person?: Person;
  isEdit?: boolean;
}

const PersonForm: React.FC<PersonFormProps> = ({ onClose, person, isEdit = false }) => {
  const { addPerson, updatePerson, loading } = usePersonContext();

  const initialValues: PersonFormValues = {
    nom: person?.nom || '',
    prenom: person?.prenom || '',
    dateNaissance: person?.dateNaissance 
      ? person.dateNaissance.toISOString().split('T')[0] 
      : '',
    genre: person?.genre || '',
    tailleCm: person?.tailleCm?.toString() || ''
  };

  const validate = (values: PersonFormValues) => {
    const errors: PersonFormErrors = {};

    if (!values.nom.trim()) {
      errors.nom = 'Le nom est obligatoire';
    } else if (values.nom.trim().length < 2) {
      errors.nom = 'Le nom doit contenir au moins 2 caractères';
    }

    if (!values.prenom.trim()) {
      errors.prenom = 'Le prénom est obligatoire';
    } else if (values.prenom.trim().length < 2) {
      errors.prenom = 'Le prénom doit contenir au moins 2 caractères';
    }

    // Date de naissance (obligatoire et valide)
    if (!values.dateNaissance) {
      errors.dateNaissance = 'La date de naissance est obligatoire';
    } else {
      const selectedDate = new Date(values.dateNaissance);
      const today = new Date();
      const minDate = new Date('1900-01-01');
      
      if (selectedDate > today) {
        errors.dateNaissance = 'La date de naissance ne peut pas être dans le futur';
      } else if (selectedDate < minDate) {
        errors.dateNaissance = 'La date de naissance ne peut pas être antérieure à 1900';
      }
    }

    if (!values.genre) {
      errors.genre = 'Le genre doit être sélectionné';
    }

    // Taille (obligatoire et valide)
    if (!values.tailleCm) {
      errors.tailleCm = 'La taille est obligatoire';
    } else {
      const taille = parseFloat(values.tailleCm);
      if (isNaN(taille) || taille <= 0) {
        errors.tailleCm = 'La taille doit être un nombre supérieur à 0';
      }
    }

    return errors;
  };

  const handleSubmit = async (values: PersonFormValues) => {
    try {
      const personData = {
        nom: values.nom.trim(),
        prenom: values.prenom.trim(),
        dateNaissance: new Date(values.dateNaissance),
        genre: values.genre as Genre,
        tailleCm: parseFloat(values.tailleCm)
      };

      if (isEdit && person) {
        await updatePerson(person.id, personData);
      } else {
        await addPerson(personData);
      }
      
      onClose();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <div className="form-header">
          <h2>{isEdit ? 'Modifier la personne' : 'Ajouter une personne'}</h2>
          <button 
            type="button" 
            className="close-btn"
            onClick={onClose}
            disabled={loading}
          >
            ×
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validate={validate}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form className="person-form">
              <div className="form-group">
                <label htmlFor="nom">Nom *</label>
                <Field
                  type="text"
                  id="nom"
                  name="nom"
                  className={errors.nom && touched.nom ? 'error' : ''}
                  placeholder="Entrez le nom"
                />
                <ErrorMessage name="nom" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="prenom">Prénom *</label>
                <Field
                  type="text"
                  id="prenom"
                  name="prenom"
                  className={errors.prenom && touched.prenom ? 'error' : ''}
                  placeholder="Entrez le prénom"
                />
                <ErrorMessage name="prenom" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="dateNaissance">Date de naissance *</label>
                <Field
                  type="date"
                  id="dateNaissance"
                  name="dateNaissance"
                  className={errors.dateNaissance && touched.dateNaissance ? 'error' : ''}
                />
                <ErrorMessage name="dateNaissance" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="genre">Genre *</label>
                <Field
                  as="select"
                  id="genre"
                  name="genre"
                  className={errors.genre && touched.genre ? 'error' : ''}
                >
                  <option value="">Sélectionnez un genre</option>
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                  <option value="Autre">Autre</option>
                </Field>
                <ErrorMessage name="genre" component="div" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="tailleCm">Taille (cm) *</label>
                <Field
                  type="number"
                  id="tailleCm"
                  name="tailleCm"
                  min="50"
                  max="300"
                  step="1"
                  className={errors.tailleCm && touched.tailleCm ? 'error' : ''}
                  placeholder="Entrez la taille en cm"
                />
                <ErrorMessage name="tailleCm" component="div" className="error-message" />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={onClose}
                  disabled={isSubmitting || loading}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-submit"
                  disabled={isSubmitting || loading}
                >
                  {isSubmitting || loading 
                    ? (isEdit ? 'Modification...' : 'Ajout...') 
                    : (isEdit ? 'Modifier' : 'Ajouter')
                  }
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default PersonForm;
