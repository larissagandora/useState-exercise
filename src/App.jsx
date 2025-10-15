
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState } from 'react'

function App() {

  
  const [number, setNumber] = useState(0);



  const changeNumber = () => {
    setNumber((prevNumber) => prevNumber +1);
  };
 
  
  return (
    <div className="App">
      <h2>Hoje estou treinando o hook useState. Clique no botão para me ajudar: </h2>
      
      <div>
      
        <button className="botao" onClick={changeNumber}> Me ajude!</button>
      </div>

      <p>Vezes que você clicou: {number}</p>
      


    </div>
  )
}
export default App
