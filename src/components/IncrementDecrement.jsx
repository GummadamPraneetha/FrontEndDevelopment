import { useState } from "react";

const IncrementDecrement = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Increment & Decrement Counter</h2>
      <h1>{count}</h1>

      <button onClick={increment} style={{ marginRight: "10px" }}>
        Increment
      </button>

      <button onClick={decrement}>
        Decrement
      </button>
    </div>
  );
};

export default IncrementDecrement;
