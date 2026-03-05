import React from "react";
import { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);
  /* You will need some function to handle the key pressed and button events */
    const onA = (e) => {
        setA(e.target.value);
    };

    const onB = (e) => {
        setB(e.target.value);
    };

    const compute = () => {
        const numA = Number(a);
        const numB = Number(b);

    if (isNaN(numA) || isNaN(numB)) {
        setResult("Error: Enter valid numbers");
        setIsError(true);
      } else {
        setResult(numA + numB);
        setIsError(false);
    }
  };

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>
      <input value={result} disabled/>
      <button onClick={compute}>Compute</button>
    </main>
  );
}

export default App;
