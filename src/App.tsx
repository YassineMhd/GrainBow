import { PersonProvider } from './context/PersonContext';
import PersonList from './components/PersonList/PersonList';
import './App.css'

function App() {
  return (
    <PersonProvider>
      <div className="app">
        <header className="app-header">
          <h1>GrainBow</h1>
          <p>Gestion d'annuaire</p>
        </header>
        <main>
          <PersonList />
        </main>
      </div>
    </PersonProvider>
  )
}

export default App
