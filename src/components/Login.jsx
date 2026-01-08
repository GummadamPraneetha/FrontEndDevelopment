import { useState } from "react";

const Login = () => {

  const defaultPassword = "admin123";

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    if (password === defaultPassword) {
      setMessage("Login Successful ✅");
    } else {
      setMessage("Invalid Password ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Simple Login</h2>

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <h3>{message}</h3>
    </div>
  );
};

export default Login;