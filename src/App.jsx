import { useState } from "react";
import Navbar from "./Components/Navbar"
import MainContent from "./Components/MainContent";
import Gameheader from "./Components/Gameheader";

function App(){
  const [score,setScore] = useState(0);
  const[bestScore,setBestScore] = useState(0);
  const [clickedIds, setClickedIds] = useState([]);

  function handleCardClick(pokemonId){
    if(clickedIds.includes(pokemonId)){
      setScore(0);
      setClickedIds([]);
      return;
    }

    const nextScore = score + 1;
    setScore(nextScore);
    setClickedIds((prev) => [...prev,pokemonId]);

    if(nextScore > bestScore){
      setBestScore(nextScore);
    }
  }

  return (
    <div className="min-h-screen bg-[#060805] text-white" >
      <Navbar score={score} bestScore={bestScore}/>
      <Gameheader/>
      <MainContent onCardSelect={handleCardClick} />
    </div>
  );
}

export default App