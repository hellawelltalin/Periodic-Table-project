import React from 'react';
import ReactDOM from 'react-dom/client';
import elements from './assets/data/PeriodicTableJSON.json'
import './App.css'


function ElementPage() {
    const currentUrl = window.location.href
    const parsed = new URL(currentUrl);
    const idLink = parsed.pathname + parsed.search + parsed.hash;
    const digits = idLink.replace(/\D+/g, "")
    const elementId = digits ? Number(digits) : null;
    const element = elements.elements.find(item => item.number === elementId)
    
   
  
  return (
    
   <main>
    <h1 className="main-header">{element?.name}</h1>
    <figure>
        <img className="elementImage" src={element?.image.url} alt="{element.image.title}" />
    </figure>
    <h1 className="elementInfo">Atomic Mass: {element?.atomic_mass}</h1>
    <h2 className="elementInfo">Category: {element?.category}</h2>
    <h2 className="elementInfo"> Molar heat: {element?.molar_heat}</h2>

   </main>
  );
}

ReactDOM.createRoot(document.getElementById('element')!).render(<ElementPage />);