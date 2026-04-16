import React, { useState } from "react";
import "../styles/Auth.css";

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Enter valid email");
      return;
    }

    alert("Login successful 🎉");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("Fill all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be 6+ chars");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    alert("Signup successful 🎉");
  };

  return (
    <div className="auth-container">
      <div className="toggle-tabs">
        <button
          className={`tab-btn ${isLogin ? "active" : ""}`}
          onClick={() => setIsLogin(true)}
        >
          Login
        </button>

        <button
          className={`tab-btn ${!isLogin ? "active" : ""}`}
          onClick={() => setIsLogin(false)}
        >
          Sign Up
        </button>
      </div>

      <div className="logo">
        <h1>🌟 Welcome</h1>
      </div>

      {error && <div className="error">{error}</div>}

      {isLogin ? (
        <form onSubmit={handleLogin} className="auth-form">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
          />

          <button className="auth-btn">Login</button>
        </form>
      ) : (
        <form onSubmit={handleSignup} className="auth-form">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            onChange={handleInputChange}
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            onChange={handleInputChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleInputChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleInputChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleInputChange}
          />

          <button className="auth-btn">Sign Up</button>
        </form>
      )}
    </div>
  );
};

export default AuthForm;