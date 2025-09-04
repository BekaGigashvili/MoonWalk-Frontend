import React, { useState } from "react";
import axios from "axios";
import "./AuthForm.scss";
import { useNavigate } from 'react-router-dom';

const SignInForm = ({ onSwitchToSignUp, onLoginSuccess }) => {
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      const response = await axios.post("http://localhost:8080/auth/login", formData);
      const { token, role } = response.data;

      if (token) {
        localStorage.setItem("jwt_token", token);
        localStorage.setItem("user_role", role);

        if (role === "HOTEL_ADMIN") {
          navigate('/hotel-admin');
        }else if (role === "SYSTEM_ADMIN"){
          navigate('/system-admin')
        }
          else {
          navigate('/main');
        }

      } else {
        setErrorMessage("Login failed");
      }
    } catch (err) {
      setErrorMessage(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="auth-form-wrapper">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign In</h2>
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
        <input type="email" name="email" placeholder="Email Address" required />
        <input type="password" name="password" placeholder="Password" required />
        <button type="submit">Submit</button>
        <p onClick={onSwitchToSignUp}>Don't have an account?</p>
      </form>
    </div>
  );
};

export default SignInForm;
