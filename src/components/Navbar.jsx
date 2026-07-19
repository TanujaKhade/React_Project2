import React from "react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
const [currency,setCurrency]=useState("INR")


const Card = ()=>{
  alert("Your card is emty")
}

const nav = useNavigate();
 const Sing_in = ()=>{
  nav("/Sign")
 }

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top  ">
      <div className="container-fluid  ">
        <NavLink className="navbar-brand" to="/">
          <img src="./img/Logo.png" className="img-fluid" style={{height:'60px'}}  alt="" />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav">

            <li className="nav-item">
              <NavLink className="nav-link" to="/home">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">About</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/india">India</NavLink>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                World
              </a>
              <ul className="dropdown-menu">
                <li><NavLink className="dropdown-item" to="/Dubai">Dubai</NavLink></li>
                <li><NavLink className="dropdown-item" to="/Malaysia">Malaysia</NavLink></li>
                <li><NavLink className="dropdown-item" to="/Singapore">Singapore</NavLink></li>
                <li><NavLink className="dropdown-item" to="/Srilanka">Sri Lanka</NavLink></li>
                <li><NavLink className="dropdown-item" to="/Thailand">Thailand</NavLink></li>
              </ul>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/visa_services">Visa Services</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/blog">Blog</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>
             <li className="nav-item">
              <NavLink className="nav-link" to="/Dashbord">Dashbord</NavLink>
            </li>



          </ul>
   <div className="dropdown ms-auto ">
          <button
            className="btn btn-outline-secondary dropdown-toggle btn-sm"
            type="button"
            data-bs-toggle="dropdown"
          >
            {currency}
          </button>

          <ul className="dropdown-menu">
            <li>
              <button
                className="dropdown-item"
                onClick={() => setCurrency("INR")}
              >
                INR
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => setCurrency("USD")}
              >
                USD
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => setCurrency("EUR")}
              >
                EUR
              </button>
            </li>
          </ul>
        </div>

        <div className="m-2">
          <button className="btn btn-outline-info btn-sm"onClick={()=>Card()}><i class="bi bi-trash3"></i></button>

        </div>

        <div className="m-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={()=>Sing_in()}><i class="bi bi-person-circle"></i></button>
        </div>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;