import React from "react";
import { Link, NavLink } from "react-router";
import logo from ".././assets/logo-GdqARQRt.png";
export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <Link
            to="/"
            className="navbar-brand d-flex align-items-center gap-2 me-0 order-lg-last text-decoration-none"
          >
            <img src={logo} alt="Lens logo" className="nav-logo" />
            <span className="d-flex flex-column lh-sm">
              <strong className="text-white">Lens</strong>
              <small className="text-orange text-nowrap d-none d-lg-block">
                The world of photography
              </small>
            </span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav nav-pill mx-lg-auto my-3 my-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/blog">
                  Blog
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  Who are we?
                </NavLink>
              </li>
            </ul>

            <div className="nav-actions order-lg-first pb-3 pb-lg-0">
              <Link to="/blog" className="btn-start">
                Start reading
              </Link>
              <button
                type="button"
                className="nav-search d-none d-lg-block"
                aria-label="Search"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* <nav className="d-flex justify-content-between align-items-center ">
        <div className="d-flex align-items-center gap-3">
          <h3>Start reading</h3>
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-4 border border-1 border-secondary p-3 rounded-3 ">
          <ul className="d-flex align-items-center gap-2">
            <li>
              <NavLink className="text-decoration-none ">Home</NavLink>
            </li>
            <li>
              <NavLink className="text-decoration-none ">Blog</NavLink>
            </li>
            <li>
              <NavLink className="text-decoration-none ">Who We Are</NavLink>
            </li>
          </ul>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <div className="">
            <h4 className="text-bg-white fw">Lens</h4>
            <h6 className="text-orange">The world of photography</h6>
          </div>
          <div className="w-25">
            <img src={logo} alt="" className="w-25 rounded-circle" />
          </div>
        </div>
      </nav> */}
    </>
  );
}
