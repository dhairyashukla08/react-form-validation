import React, { useState } from "react";
import "./App.css"

const App = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isValid, setIsValid] = useState({
    email: false,
    password: false,
    confirmPassword: false,
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
    confirmPassword: false,
  });
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    if (name === "email") {
      setIsValid({ ...isValid, email: validateEmail(value) });
    } else if (name === "password") {
      setIsValid({ ...isValid, password: value.length >= 8,confirmPassword: value === formData.confirmPassword && formData.confirmPassword !== "" });
    } else if (name === "confirmPassword") {
      setIsValid({
        ...isValid,
        confirmPassword: value === formData.password && value !== "",
      });
    }
  };
  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const isFormValid =
      isValid.email && isValid.password && isValid.confirmPassword;
    if (isFormValid) {
      alert("Form submitted successfully");
    } else {
      alert("Can't submit the form");
    }
  };
  const getEmailBorderStyle = () => {
    if (!touched.email || formData.email === "") return {};
    return { border: isValid.email ? "2px solid green" : "2px solid red" };
  };
  const getPasswordBorderStyle = () => {
    if (!touched.password || formData.password === "") return {};
    return { border: isValid.password ? "2px solid green" : "2px solid red" };
  };

  const getConfirmPasswordBorderStyle = () => {
    if (!touched.confirmPassword || formData.confirmPassword === "") return {};
    return { border: isValid.confirmPassword ? "2px solid green" : "2px solid red" };
  };
  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="signup-form">
        <h2>Create Account</h2>
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={() => handleBlur("email")}
            style={getEmailBorderStyle()}
            placeholder="example@gmail.com"
          />
          {touched.email && !isValid.email && (
            <span className="error">Invalid email format</span>
          )}
        </div>
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={getPasswordBorderStyle()}
            onBlur={() => handleBlur('password')}
            placeholder="At least 8 characters"
          />
          {touched.password && !isValid.password && (
            <span className="error">Password must be at least 8 characters</span>
          )}
        </div>
        <div className="input-group">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={() => handleBlur('confirmPassword')}
            style={getConfirmPasswordBorderStyle()}
            placeholder="Repeat password"
          />
          {touched.confirmPassword && !isValid.confirmPassword && (
            <span className="error">Passwords do not match</span>
          )}
        </div>
        <button type="submit" className="submit-btn">Sign Up</button>
      </form>
    </div>
  );
};

export default App;
