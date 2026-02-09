console.log("✅ LOGIN RUNNING");


import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function login() {
    if (username === "admin" && password === "1234") {
      nav("/welcome"); // go to welcome page
    } else {
      setError("Invalid username or password");
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h1>StockWise Login</h1>

        <input
          style={styles.input}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={login}>
          Login
        </button>

        {error && <div style={styles.error}>{error}</div>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh"
  },

  box: {
    background: "rgba(255,255,255,0.05)",
    padding: "40px",
    borderRadius: "12px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "none"
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#38bdf8",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer"
  },

  error: {
    color: "#f87171",
    marginTop: "10px"
  }
};
