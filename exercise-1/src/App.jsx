import React from "react";
import { useState } from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isSunny,setSunny]=useState(true)

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setSunny(true)
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setSunny(false)
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if(isSunny){
      return "Sun time"
    }else{
      return "Rain time"
    }
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if(isSunny){
      return "yellow"
    }else{
      return "blue"
    }
  }

  return (
    <main style={{backgroundColor:getBackgroundColor()}}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
