import React, { useState } from "react";
import axios from "axios";
import "./AuthForm.css";

const SignUpForm = ({ onSwitchToSignIn }) => {
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      firstName: e.target.firstName.value,
      lastName: e.target.lastName.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      const response = await axios.post("http://localhost:8080/auth/register", formData);

      if (response.status === 201) {
        setSuccess(true);
        setErrorMessage("");
        setTimeout(() => {
          onSwitchToSignIn();
        }, 5000);
      } else {
        setErrorMessage(response.data?.message || "Registration failed");
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || error.message || "Error connecting to server"
      );
    }
  };

  if (success) {
    return (
      <div className="auth-form-wrapper">
        <div className="auth-form">
          <h2>Registration was successful!</h2>
          <p>Please check your email to confirm your account.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-form-wrapper">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
        <input type="text" name="firstName" placeholder="First Name" required />
        <input type="text" name="lastName" placeholder="Last Name" required />
        <input type="email" name="email" placeholder="Email Address" required />
        <input type="password" name="password" placeholder="Password" required />
        <button type="submit" onClick={onSwitchToSignIn}>Submit</button>
        <p onClick={onSwitchToSignIn}>Already have an account?</p>
      </form>
    </div>
  );
};

export default SignUpForm;
