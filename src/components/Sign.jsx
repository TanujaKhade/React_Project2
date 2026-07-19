import React, { useState } from "react";
import "./sign.css";


const Sign = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome ${data.name}`);
  };

  return (
    <div className="login-container">
      {/* FORM */}
      <div className="login-form">
        <h2>Sign your Account</h2>

        <form onSubmit={handleSubmit}>
          <label>Name<span>*</span></label>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Enter name"
            required
          />

          <label>Email<span>*</span></label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />

          <label>Password<span>*</span></label>
          <input
            type="password"
            name="password"
            value={data.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />

          <div className="options">
            <label className="remember">
              <input
                type="checkbox"
                name="remember"
                checked={data.remember}
                onChange={handleChange}
              />
              Remember me
            </label>
            <a href="#">Lost password?</a>
          </div>

          <button className="signin-btn">Sign In</button>

          <p className="or">Or Login With</p>

          <div className="social-btns">
            <button type="button">Google</button>
            <button type="button">Facebook</button>
          </div>

          <p className="signup">
            New customer? <a href="/Login">Login </a>
          </p>
        </form>
      </div>

      {/* IMAGE */}
      <div className="login-image">
        <img src="./img/Log.png" alt="login" />
      </div>
    </div>
  );
};

export default Sign;