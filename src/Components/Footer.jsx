import React from "react";
import { Link } from "react-router";

export default function Footer({
  siteInfo: { youtube, github, linkedin, twitter },
}) {
  return (
    <>
      <footer className="footer container-fluid pt-5 mt-5 border-top border-1 border-secondary">
        <div className="row g-4 py-5 border-bottom border-1 border-secondary">
          {/* Stay Informed */}
          <div className="col-md-3 col-6">
            {/* Stay Informed  Card*/}
            <div className=" d-flex flex-column gap-3 ">
              {/* Title */}
              <h5 className="title  fw-bold">Stay Informed</h5>
              <p className="text-secondary small">
                Subscribe to receive the latest articles and updates.
              </p>
              <div className="form-contact">
                <input
                  className=" mb-4"
                  type="email"
                  placeholder="Enter Your email address"
                />
                <button className="">Subscribe</button>
              </div>
            </div>
          </div>
          {/* Explore */}
          <div className="col-md-3 col-6">
            <div className=" d-flex flex-column gap-3 ">
              {/* Title */}
              <h5 className="title  fw-bold text-center">explore</h5>
              <div className="d-flex flex-column gap-3">
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/home"
                >
                  Home
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/blog"
                >
                  Blog
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/about"
                >
                  Who are we?
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
              </div>
            </div>
          </div>
          {/* Categories */}
          <div className="col-md-3 col-6">
            <div className=" d-flex flex-column gap-3 ">
              {/* Title */}
              <h5 className="title  fw-bold text-center">Categories</h5>
              <div className="d-flex flex-column gap-3">
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/blog?category=Lighting"
                >
                  lighting
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/blog?category=Portrait"
                >
                  portrait
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/blog?category=Landscape"
                >
                  landscape
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
                <Link
                  className="page-link text-decoration-none  small fw-bold text-end"
                  to="/blog?category=Techniques"
                >
                  Technologies
                  <i class="fa-solid fa-chevron-left"></i>
                </Link>
              </div>
            </div>
          </div>
          {/* Lens */}
          <div className="col-md-3 col-6">
            <div className=" d-flex flex-column gap-3 ">
              {/* Title */}
              <h5 className=" fw-bold text-white">
                Lens <span className="special-charcter">A</span>
              </h5>
              <p className="text-secondary small">
                A blog specializing in the art of photography, we share with you
                the secrets of professionals and practical tips to develop your
                skills.
              </p>
              <div className="social-links">
                <Link to={youtube}>
                  <span className="">
                    <i class="fa-brands fa-youtube"></i>
                  </span>
                </Link>

                <Link to={linkedin}>
                  <span className="">
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                </Link>
                <Link to={github}>
                  <span className="">
                    <i class="fa-brands fa-github"></i>
                  </span>
                </Link>
                <Link to={twitter}>
                  <span className="">
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Right Reseved */}
        <div className="mt-3 d-flex justify-content-between align-items-center">
          <div className="service-policy d-flex justify-content-center align-items-center gap-4  small">
            <p>Terms of Service</p>
            <p>privacy policy</p>
          </div>
          <p className="text-secondary">
            © 2026 Lens . Made with love All rights reserved.
            <i className="text-danger fa-solid fa-heart"></i>
          </p>
        </div>
      </footer>
    </>
  );
}
