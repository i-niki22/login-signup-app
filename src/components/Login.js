import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputField from "./InputField";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let tempErrors = {};

    if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
      tempErrors.username = "Invalid username!";
    }

    if (!/^[a-zA-Z0-9@#$%^&+=]+$/.test(password)) {
      tempErrors.password = "Invalid password!";
    }

    if (username === password) {
      tempErrors.password = "Username and password should not be the same!";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login Successful!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 auth-container">
      <div className="w-96 bg-white p-6 rounded-lg shadow-lg auth-box">
        <h2 className="text-2xl font-bold text-center mb-4 auth-title">
          Login
        </h2>
        <form onSubmit={handleLogin}>
          <InputField
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
          />
          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-teal-600 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
