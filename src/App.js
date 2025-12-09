import React from "react";
import "./App.css"; // ✅ STEP 1: CSS import

function validateLoginForm() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Please fill in all fields.");
    return false;
  }

  alert("Login successful!");
  return true;
}

function App() {
  return (
    <div className="App"> {/* Optional: styled in CSS */}
      <h2>Login Form</h2>

      {/* ✅ STEP 3: Form inputs with correct IDs */}
      <input
        type="text"
        id="username"
        placeholder="Username"
      />
      <br />
      <input
        type="password"
        id="password"
        placeholder="Password"
      />
      <br />

      {/* ✅ Button to trigger validation */}
      <button onClick={validateLoginForm}>Login</button>
    </div>
  );
}

export default App;