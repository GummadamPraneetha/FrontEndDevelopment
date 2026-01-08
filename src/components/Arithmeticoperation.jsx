import React, { useState } from "react";

const Arthimeticoperation = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);

  const add = () => setResult(Number(a) + Number(b));
  const subtract = () => setResult(Number(a) - Number(b));
  const multiplication = () => setResult(Number(a) * Number(b));

  const divide = () => {
    if (Number(b) === 0) {
      setResult("Cannot divide by zero");
    } else {
      setResult(Number(a) / Number(b));
    }
  };

  return (
    <div>
      <h2>Arithmetic operation</h2>

      <input
        type="number"
        placeholder="Enter first number"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter second number"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />

      <br /><br />

      <button onClick={add}>Add</button>
      <button onClick={subtract}>Subtract</button>
      <button onClick={multiplication}>Multiply</button>
      <button onClick={divide}>Divide</button>

      <br /><br />

      <h3>Result: {result}</h3>
    </div>
  );
};

export default Arthimeticoperation;