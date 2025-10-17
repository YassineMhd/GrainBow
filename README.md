# Annuaire des Personnes

Gestion d'annuaire de personnes avec operations CRUD et filtrage.

## 🚀 Fonctionnalités

- **CRUD** : Ajout, modification, suppression et affichage des personnes
- **Filtrage** : Recherche par nom/prénom, filtrage par genre et âge
- **Tri dynamique** : Tri par nom, prénom, âge ou taille (croissant/décroissant)
- **Interface responsive** : Adaptée aux mobiles
- **Validation des formulaires** : utilisation de Formik
- **Simulation d'API et erreur Reseau** : Appels asynchrones simulés avec setTimeout , simulatiom erreur avec Math.random() < 0.1 (10% de chance)
- **Gestion d'erreurs** : Affichage des erreurs réseau en haut de la page avec possibilité de fermeture

## 🛠️ Technologies utilisées

- **React 19** avec **TypeScript**
- **Vite** pour le build et le développement
- **Formik** pour la gestion des formulaires
- **React Context API** pour la gestion d'état
- **CSS3** avec design responsive (je me suis basé sur un ancien projet, pour ce concentrer sur les fonctionalités importantes du projet)

## 📦 Installation et lancement

### Prérequis
- Node.js (version 16 ou supérieure)
- npm

### Instructions de lancement

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd GrainBow
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application en mode développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   L'application sera accessible à l'adresse : `http://localhost:5173`


## 🎯 Choix techniques

### **React Context API**
- Choisi pour la gestion d'état globale simple (pas besoin d'un state manager)
- Permet un partage facile des données entre composants

### **Formik**
- Gestion des formulaires avec validation et erreurs

### **TypeScript**
- Typage fort pour une meilleure maintenabilité
- Détection d'erreurs à la compilation aavec autocomplétion

### **Architecture modulaire**
- Chaque composant dans son propre dossier avec ses styles
- Séparation des responsabilités
- Facilite la maintenance et les tests

## 🔧 améliorations possibles

### **Limites actuelles**
- **Persistance** : Les données sont perdues au rechargement de la page
- **API réelle** : Simulation basique avec gestion d'erreurs simple
- **Tests** : Pas de tests unitaires ou d'intégration
- **Accessibilité** : Peut être améliorée (ARIA, navigation clavier)
- **Internationalisation** : Interface uniquement en français

### **Améliorations possibles**

- **LocalStorage** : Persistance des données côté client
- **Tests unitaires** : Jest + React Testing Library
- **Validation avancée** : Utilisation de 'Yup' ou 'Zod'
- **Messages de feedback** : Notifications de succès (ajout, modification, suppression réussie)
- **Gestion d'erreurs avancée** : Retry automatique, Toast notifications
- **Custom hooks**: Separer la logique de l'UI

- **API REST** : Intégration avec un backend réel
- **React Query** : Cache et synchronisation des données
- **Pagination** : Pour de grandes listes
