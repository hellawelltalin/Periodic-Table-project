import React from 'react';
import "@google/model-viewer";
import { useState } from "react";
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
    const [temp, setTemp] = useState(295); 
    const state = temp < element?.melt ? "Solid" : temp < element?.boil ? "Liquid" : "Gas"; 
    const [radiusType, setRadiusType] = useState("empirical");
    

  return (
    
   <main>
    <div className="nameContainer">
      
      <h1 className="main-header">{element?.name}</h1>
      <figure>
          <img className='elementImage' src={element?.bohr_model_image} alt={element?.image.title} />
      </figure>
    </div>

    <h3 className="elementSummary" >{element?.summary}</h3>
    <div className="element-info-grid elementInfo">
      <h3>Symbol</h3>
      <h3>Number</h3>
      <h3>Mass</h3>
      </div> 

    <div className="element-info-grid elementInfo elementSummary">
      <h3>{element?.symbol}</h3>
      <h3>{element?.number}</h3>
      <h3>{element?.atomic_mass}</h3>
      </div>

      <hr className="divider" />

      <h2 className='elementInfo'>Temperature</h2>

    <div className="slider-container elementInfo">

       <h3>{state} at {Math.round(temp - 273.15)} °C</h3>

      <input
        type="range"
        id='slider'
        min={-273}
        max={6000}
        className='slider'
        value={temp}
        step={0.1}
        onChange={(e) => setTemp(Number(e.target.value))}
      />
     
    </div>
  
    <div className="buttonContainer elementInfo">
      <button className='elementButton' onClick={()=> setTemp(295)}>Room Temperature</button>
      <button className='elementButton' onClick={()=> setTemp(307)}>In your hand</button>
      <button className='elementButton' onClick={()=> setTemp(2773)}>furnace</button>
    </div>

<hr className="divider" />
   <h2 className='elementInfo'>Appearance</h2>
   <h3 className='elementInfo elementSummary'>{element?.appearance}</h3>

 <div className="modelContainer">
  <figure>
    <model-viewer
      src={element?.bohr_model_3d}
      camera-controls
      auto-rotate
      style={{height: "400px", width: "400px" }}
    />
  </figure>

  <figure>
    <img className="elementAppearance" src={element?.image.url} alt={element?.image.title} />
  </figure>
</div>
 
  <hr className="divider" />
  <h2 className='elementInfo'>Atom</h2> 
  <h3 className='elementInfo elementSummary'>Electron Configuration: {element?.electron_configuration_semantic}</h3>
  <h3 className='elementInfo elementSummary'>Electron shells: {element?.electron_configuration}</h3>   
  <h3 className='elementInfo elementSummary'>Electron affinity: {element?.electron_affinity}</h3> 
  
 <div className="colorContainer">
   <h3 className='elementInfo elementSummary'>Colour swatch: {element?.['cpk-hex']} </h3> 
   <div
    className="swatch"
    style={{ backgroundColor: `#${element["cpk-hex"]}` }}
    title={`#${element["cpk-hex"]}`}
  />
 </div>
  <hr className="divider" />

  <h2 className='elementInfo'>Properties</h2> 
  <h3 className='elementInfo elementSummary'>Category: {element?.category}</h3>
  <h3 className='elementInfo elementSummary'>Density: {element?.density} {element?.density_unit}</h3>   
  <h3 className='elementInfo elementSummary'>Electron affinity: {element?.electron_affinity}</h3> 
  <h3 className='elementInfo elementSummary'>Group: {element?.group}</h3> 
  <h3 className='elementInfo elementSummary'>Period: {element?.period}</h3> 
  <h3 className='elementInfo elementSummary'>block: {element?.block}</h3> 
  <div className="elementInfo elementSummary">
    <label htmlFor="radius">Atomic radius: </label>
    <select
      id="radius"
      value={radiusType}
      onChange={(e) => setRadiusType(e.target.value)}
      className="typeDropdown"
    >
      {Object.keys(element.atomic_radii).map((type) => (
        <option key={type} value={type}>
          {type.replace(/_/g, " ")}
        </option>
      ))}
    </select>
     <p>
  {element.atomic_radii[radiusType]
    ? `${element.atomic_radii[radiusType].join(", ")} pm`
    : "No data"}
    </p>
  </div>
  <h3 className='elementInfo elementSummary'>Ionization energies: {element?.ionization_energies.join(", ")}</h3> 
    <hr className="divider" />
   </main>
  );
}

ReactDOM.createRoot(document.getElementById('element')!).render(<ElementPage />);