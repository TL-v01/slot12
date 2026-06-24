import { useCallback } from 'react'
import AnimalCard from './AnimalCard.jsx'
import animals from './animals.js'
import './App.css'

export default function App() {
  const showAdditional = useCallback((additional) => {
    const details = [`notes: ${additional.notes ?? 'No Additional Information'}`]

    if (additional.link) {
      details.push(`link: ${additional.link}`)
    }

    window.alert(details.join('\n'))
  }, [])

  return (
    <main className="app-shell">
      <h1>Animals</h1>
      <section className="animal-grid">
        {animals.map((animal) => (
          <AnimalCard
            key={animal.name}
            name={animal.name}
            scientificName={animal.scientificName}
            size={animal.size}
            diet={animal.diet}
            additional={animal.additional}
            showAdditional={showAdditional}
          />
        ))}
      </section>
    </main>
  )
}
