import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {
 const [pokemonName, setPokemonName] = useState("");
  const [pokemonData, setPokemonData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const getpokemon = async () => {
    try {
      const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`;

      const response = await axios.get(url);
      console.log(response);

      setPokemonData(response.data);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Pokemon not found! 'pikachu' or 'charizard'.");
      setPokemonData(null);
    }
  };
     
  return (
    
    <div className="d-flex justify-content-center align-items-center bg-dark min-vh-100 p-3">
      <div className="big-whte p-5 rounded shadow-lg text-center" style={{ width: "400px" }}>
        <h1 className="text danger fw-bold mb-4">pokedex 🔴</h1>

        {/* 2. The input Box */}
        <input
          type="text"
          placeholder="Enter Pokemon (e.g., ditto,mew)"
         className="form-control mb-3text-center fs-5"
         value={pokemonName}
          onChange={(e) => setPokemonName(e.target.value)} />

    <button className="btn btn-danger w-100 fw-bold mb-4" onClick={getpokemon}>
          Search
        </button>

        {/* 3. Display Error */}
        {errorMessage &&(
          <div className="alert alert-warning">{errorMessage}</div> 
        )}
       {pokemonData && (
          <div className="mt-4 p-3 bg-light rounded border-danger">
            <h2 className="text-capitalize fw-bold">{pokemonData.name}</h2>
            
            <img
              src={pokemonData.sprites.front_default}
              alt={pokemonData.name}
              style={{ width: "150px" }}
              /> 

              <div className="d-flex justify-content-around mt-3">
                <div>
                  <strong>Height:</strong> <br/> {pokemonData.height * 10} cm
                </div>
                <div>
                  <strong>Weight:</strong> <br/> {pokemonData.weight / 10} kg
                </div>
              </div>

              <div className="mt-3">
                <strong>Types:</strong> <span className="text-capitalize">{pokemonData.types[0].type.name}</span>
              </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
