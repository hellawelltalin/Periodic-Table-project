import { useState } from 'react'
import './App.css'
import elements from './assets/data/PeriodicTableJSON.json'

function App() {
   return (
    <>
    <section className="periodicTable">
       <ol >
         {elements.elements
           .filter(item => item.number <= 118)
           .map(item => (
             <li
               key={item.number}
               className="cell"
               data-category={item.category}
               style={{ gridColumn: item.xpos, gridRow: item.ypos }}
             >
                <a href={`/element.html?id=${item.number}`} >
               <span className="number">{item.number}</span>
               <span className="mass">{item.atomic_mass.toFixed(3)}</span>
               <span className="symbol">{item.symbol}</span>
               <span className="name">{item.name}</span>
                </a>
             </li>
            
           ))}
       </ol>
     </section>
     
    <fieldset>
    <legend>Filter</legend>

    <label>
        <input type="radio" id="all" name="filter"></input>
        All
    </label>

    <label>
        <input type="radio" id="alk" name="filter"></input>
        Alkaline Earth Metals
    </label>

    <label>
        <input type="radio" id="ptm" name="filter" ></input>
        Post-Transition Metals
    </label>

    <label>
        <input type="radio" id="dnm" name="filter" ></input>
        Reactive Non-Metals
    </label>

    <label>
        <input type="radio" id="ng" name="filter"></input>
        Noble Gases
    </label>

    <label>
        <input type="radio" id="act" name="filter" ></input>
        Actinides
    </label>

    <label>
        <input type="radio" id="aki" name="filter" ></input>
        Alkali Metals
    </label>

    <label>
        <input type="radio" id="tm" name="filter" ></input>
        Transition Metals
    </label>

    <label>
        <input type="radio" id="mtl" name="filter" ></input>
        Metalloids (Semimetals)
    </label>

  <label>
        <input type="radio" id="ltn" name="filter" ></input>
        Lanthanides
    </label>


</fieldset>
       
       </>

  )
}


export default App
