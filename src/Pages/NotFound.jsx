import React from "react";
import notFound from "../assets/notfound.avif";
import { Link } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <img
        className="w-50 rounded shadow position-relative start-50 translate-middle-x mt-5"
        src={notFound}
        alt="Not found"
      />
      <h1 className="w-50 bg-info p-2 rounded-2 text-center text-white position-relative start-50 translate-middle-x">
        <Link className="text-decoration-none text-white" to="/">
          Go to Home
        </Link>
      </h1>
      <section className="error-page d-flex justify-content-center align-items-center flex-column gap-3 min-vh-100 ">
        {/* icon */}
        <div className="emojy">
          <i class="fa-solid fa-face-frown"></i>
        </div>
        <h3 className="text-white fw-bold">Sorry! Page not found</h3>
        <p className="text-secondary fw-bold text-center">
          The page you are looking for does not exist or has been moved. Let us
          get you back on track.
        </p>
        <div className="d-flex gap-3">
          {/* Buttons Link */}
          <button className="rounded-pill p-3">
            <Link to="/">Go to The Main Page</Link>
          </button>
          <button className="rounded-pill p-3">
            <Link to="/blog">Browse articles</Link>
          </button>
        </div>

        <p className="text-secondary text-center mt-5">
          You might find this helpful:
        </p>
        <div className="helpful-Links d-flex justify-content-between align-items-center gap-5">
          <span className="text-orange small">
            <Link to="/">Privacy</Link>
          </span>
          <span className="text-orange small">
            <Link to="/about">Who we Are</Link>
          </span>
          <span className="text-orange small">
            <Link to="/blog">Blog</Link>
          </span>
        </div>
      </section>
      <Footer />
    </>
  );
}
