import './App.css';
import image from './imgs/image.png';
import { useState } from 'react';

const nome = "V1";
let hobby = "videogames";
let cor = "azul";
let filme = "Angry Birds 2";

function App2() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="App">
      <h1>Nome: {nome}</h1>
      <img height="200px" alt="" src={image}></img>
      <br></br>
      <button onClick={() => setIsVisible(!isVisible)}>Mudar</button>
      {isVisible && (
        <div id="pessoal">
          <p>Hobby: {hobby}</p>
          <p>Cor Favorita: {cor}</p>
          <p>Filme favorito: {filme}</p>
        </div>
      )}
    </div>
  );
}

export default App2;