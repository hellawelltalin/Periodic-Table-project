import { useState } from 'react'
import './App.css'
import elements from './assets/data/PeriodicTableJSON.json'

function App() {
  return (
    <>
      <section className='periodicTable' id="center">
      <ol>
      {elements.elements.map(item => (
        <li data-category={item.category} className="cell" key={item.number}>
          <abbr>{item.name}</abbr>
          <abbr>{item.atomic_mass}</abbr>
          </li>
         
      ))}
      </ol>
      </section>
    </>
  )
}

export default App
