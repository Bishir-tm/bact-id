// SignupForm.js
import React, { useState } from "react";
import { useUser } from "../contexts/UserContext";
import { Link, useNavigate } from "react-router-dom"; // Make sure to use useNavigate instead of useHistory
import Swal from "sweetalert2";

const SignupForm = () => {
  const { dispatch } = useUser();
  const navigate = useNavigate(); // Use useNavigate here
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Signup Successful",
          text: "You can now login with your credentials.",
        });

        // Redirect to the login page
        navigate("/login");
      } else {
        const errorData = await response.json();
        console.error("Failed to create user:", errorData.message);

        Swal.fire({
          icon: "error",
          title: "Signup Failed",
          text: errorData.message || "An error occurred during signup.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: "An unexpected error occurred during signup.",
      });
    }
  };

  return (
    <div className="d-flex align-items-center flex-column justify-content-center">
      <form onSubmit={handleSignup} className="w-50 mx-auto">
        <h1 className="display-1 py-3 text-center fw-bolder ">Signup</h1>

        <div className="mb-3">
          <label htmlFor="fullname" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            className="form-control"
            id="fullname"
            name="fullname"
            value={formData.fullname}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="mb-3">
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
          Sign Up
        </button>
      </form>
      <p className="text-center my-3">
        Already registered ?
        <Link className="text-primary" to="/login">
          {" "}
          Login here
        </Link>
      </p>
    </div>
  );
};

export default SignupForm;
