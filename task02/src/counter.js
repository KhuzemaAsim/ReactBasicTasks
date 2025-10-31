import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0); // count is current counter value(0) and setCount is the function called when its state is changed
  const [step, setStep] = useState(1);   // how much to increment/decrement by

  
  const handleStepChange = (e) => {
    setStep(Number(e.target.value)); // setStep(Number) convert value to number
  };


  const increment = () => {
    setCount((prevCount) => prevCount + step); 
  };

 const decrement = () => {
    setCount((prevCount) => 
        {
      if (prevCount - step < 0)
         {
        return 0; // applying check so value don’t go below zero
        } 
        else
             {
        return prevCount - step; //  in normal case
      }
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Counter Component</h2>
      
      <p style={{ fontSize: "20px" }}>Current Count: {count}</p>

      <label>
        Step Value:{" "}
        <input
          type="number"
          value={step}
          onChange={handleStepChange}
          min="1"
        />
      </label>

      <br /><br />

      <button onClick={increment}>Increase</button>
      <button onClick={decrement} disabled={count === 0}>
        Decrease
      </button>
    </div>
  );
}
