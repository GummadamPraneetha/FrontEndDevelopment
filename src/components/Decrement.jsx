import { useState } from "react";

const Decrement = () => {

  const [count, setCount] = useState(0);

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Decrement Counter</h2>
      <h1>{count}</h1>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
};

export default Decrement;