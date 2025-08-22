import React, { useState } from "react";
import { useUser } from "../contexts/UserContext";
import { Link, useNavigate } from "react-router-dom"; // Make sure to use useNavigate instead of useHistory
import Swal from "sweetalert2";

const LoginForm = () => {
  const { dispatch } = useUser();
  const navigate = useNavigate(); // Use useNavigate here
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const { token, expiresIn } = await response.json();

        // Store the token in localStorage or a secure storage method
        localStorage.setItem("token", token);
        // You might also want to store the expiration time and handle token refresh

        // Dispatch a LOGIN action with user data
        dispatch({ type: "LOGIN", payload: { token, expiresIn } });

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "Welcome back!",
        });

        // Redirect to the home page
        navigate("/");
      } else {
        const errorData = await response.json();
        console.error("Authentication failed:", errorData.message);

        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text:
            errorData.message ||
            "Authentication failed. Username or Password is incorrect.",
        });
      }
    } catch (error) {
      console.error("Error:", error);

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "An unexpected error occurred during login.",
      });
    }
  };

  return (
    <div className="d-flex align-items-center  flex-column justify-content-center">
      <form onSubmit={handleLogin} className="w-50 mx-auto">
        <h1 className="display-1 py-3 text-center fw-bolder ">Login</h1>
        <div className="mb-3 ">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100 btn-block">
          Login
        </button>
      </form>
      <p className="text-center my-3">
        Not registered ?
        <Link className="text-primary" to="/signup">
          {" "}
          Signup here
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
