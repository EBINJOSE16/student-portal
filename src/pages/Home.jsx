import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import "./Home.css";
import bgImage from "../assets/slides/bg.png";
import studentImg from "../assets/slides/dd.png";
import logo from "../assets/slides/logo.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { users } = useSelector((state) => state.userstate);
  const navigate = useNavigate();

  const [logindata, setLogindata] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  // ✅ Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setLogindata((prev) => ({
      ...prev,
      [name]: value,
    }));

    // ✅ Remove error when user starts typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ✅ Handle Login
  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {
      email: "",
      password: "",
    };

    // ✅ Validation
    if (!logindata.email) {
      newErrors.email = "Email is required";
    }

    if (!logindata.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    if (newErrors.email || newErrors.password) {
      return;
    }

    // ✅ Check User
    const user = users?.find(
      (u) =>
        u.email === logindata.email &&
        u.password === logindata.password
    );

    if (!user) {
      toast.error("Invalid email or password ❌");

      // ✅ CLEAR INPUTS WHEN LOGIN FAILS
      setLogindata({
        email: "",
        password: "",
      });

      return;
    }

    toast.success("Login successful ✅");

    // ✅ Clear errors
    setErrors({
      email: "",
      password: "",
    });

    navigate("/mainpage");
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="login-card">
        <div className="left-section">
          <h2 className="title">Student Login</h2>
          <img src={studentImg} alt="student" className="left-image" />
        </div>

        <div className="right-section">
          <div className="login-box">
            <img src={logo} alt="logo" className="login-logo" />

            <h3>Login to your Account</h3>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <input
                type="text"
                name="email"
                value={logindata.email}
                onChange={handleChange}
                placeholder="Student email"
                className={errors.email ? "error-input" : ""}
              />
              {errors.email && (
                <p className="error-text">{errors.email}</p>
              )}

              {/* Password */}
              <input
                type="password"
                name="password"
                value={logindata.password}
                onChange={handleChange}
                placeholder="Password"
                className={errors.password ? "error-input" : ""}
              />
              {errors.password && (
                <p className="error-text">{errors.password}</p>
              )}

              <p className="forgot">Forget Password</p>

              <button type="submit">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;