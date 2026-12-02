import React from "react";
import photo1 from "../assets/photo-6.jpg";
import { Link } from "react-router";
export default function About() {
  return (
    <>
      <section className="d-flex justify-content-center align-items-center flex-column gap-4 pt-5 ">
        {/* Badge */}
        <div className="box-badge  border-orange text-orange h6  rounded-pill px-2 py-3 d-flex justify-content-center align-items-center text-center">
          Who we are <span className="sign plus"></span>
          <span className="sign"></span>
        </div>
        <h1 className="about-header">
          Our mission is
          <span className=""> to inform and inspire</span>
        </h1>
        <p className="text-secondary text-center w-75 fw-bold fs-5">
          A blog specializing in the art of photography, we share professional
          secrets and practical tips to develop your skills. We are passionate
          about sharing knowledge and helping photographers grow their talents
          through high-quality content.
        </p>
        {/* Summary */}
        <div className="d-flex justify-content-center align-items-center gap-3 w-100 mt-5 px-3">
          <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
            <span className="text-orange">
              <i class="fa-solid fa-book-open fs-5 fw-bold"></i>
            </span>
            <span className="text-orange fs-5 fw-bold">+15</span>
            <span className="text-secondary small">classification</span>
          </div>
          <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
            <span className="text-orange">
              <i class="fa-solid fa-pen-nib fs-4 fw-bold"></i>
            </span>
            <span className="text-orange fs-5 fw-bold">+50</span>
            <span className="text-secondary small">expert writer</span>
          </div>
          <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
            <span className="text-orange">
              <i class="fa-solid fa-newspaper fs-4 fw-bold"></i>
            </span>
            <span className="text-orange fs-5 fw-bold">+500</span>
            <span className="text-secondary small">Published article</span>
          </div>
          <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
            <span className="text-orange">
              <i class="fa-solid fa-users fs-4 fw-bold"></i>
            </span>
            <span className="text-orange fs-5 fw-bold">+2 million</span>
            <span className="text-secondary small">Monthly reader</span>
          </div>
        </div>
      </section>
      {/* Our Values */}
      <section className="py-5  border-top border-1 border-secondary mt-5">
        {/* Title */}
        <div className="d-flex justify-content-center align-items-center flex-column gap-4 pt-4">
          <h2 className="text-white position-relative">
            {" "}
            <span className="line-mark ms-2 position-absolute"></span> Our
            values
            <span className="line-mark me-2 position-absolute"></span>
          </h2>
          <p className="text-secondary fw-bold">
            The principles that guide everything we create
          </p>
        </div>
        {/*  Values */}
        <div className="container-fluid">
          <div className="row g-3">
            <div className="col-6">
              <div className="card-value d-flex justify-content-center align-items-center flex-column gap-3">
                <span>
                  <i class="fa-solid fa-bolt-lightning"></i>
                </span>
                <h6 className="fw-bold"> practical focus</h6>
                <p className="text-secondary small">
                  practical focus Real-life examples you can apply today
                </p>
              </div>
            </div>
            <div className="col-6">
              <div className="card-value d-flex justify-content-center align-items-center flex-column gap-3">
                <span>
                  <i class="fa-solid fa-bolt-lightning"></i>
                </span>
                <h6 className="fw-bold"> Quality First</h6>
                <p className="text-secondary small">
                  Well-thought-out and expertly written content
                </p>
              </div>
            </div>
            <div className="col-6">
              <div className="card-value d-flex justify-content-center align-items-center flex-column gap-3">
                <span>
                  <i class="fa-solid fa-arrows-rotate"></i>
                </span>
                <h6 className="fw-bold"> Always up-to-date</h6>
                <p className="text-secondary small">
                  Latest trends and best practices
                </p>
              </div>
            </div>
            <div className="col-6">
              <div className="card-value d-flex justify-content-center align-items-center flex-column gap-3">
                <span>
                  <i class="fa-solid fa-handshake"></i>
                </span>
                <h6 className="fw-bold"> the society</h6>
                <p className="text-secondary small">
                  Learn with thousands of photographers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Our Team */}
      <section className="p-5 mt-5 border-top border-1 border-secondary">
        <div className="d-flex justify-content-center align-items-center gap-3 flex-column">
          {/* Badge */}
          <div className="box-badge  border-orange text-orange h6  rounded-pill px-2 py-3 d-flex justify-content-center align-items-center text-center">
            Our team <span className="sign plus"></span>
          </div>
          <h3 className="text-white fw-bold">Get to know our book</h3>
          <p className="text-secondary text-center w-75 fw-bold fs-5">
            Our team of experienced photographers and writers are passionate
            about sharing their knowledge with the community.
          </p>
        </div>
        {/* Card PhotoGarher */}
        <div className="container-fluid">
          <div className="row g-3">
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Muhammad Ali</h6>
                {/* Job */}
                <span className="text-orange">Portrait photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Salem Ahmed</h6>
                {/* Job */}
                <span className="text-orange">professional photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Dawood Khaled</h6>
                {/* Job */}
                <span className="text-orange">Photography instructor</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Ibrahim Hassan</h6>
                {/* Job */}
                <span className="text-orange">Nature photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Laith Mahmoud</h6>
                {/* Job */}
                <span className="text-orange">visual artist</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Jamal Abdullah</h6>
                {/* Job */}
                <span className="text-orange">
                  Photographer and technical reviewer
                </span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Nader Saeed</h6>
                {/* Job */}
                <span className="text-orange">Street photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Khalid Al-Faisal</h6>
                {/* Job */}
                <span className="text-orange">Astrophotographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Hani Al-Shammari</h6>
                {/* Job */}
                <span className="text-orange">Food photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Omar Al-Rashed</h6>
                {/* Job */}
                <span className="text-orange">Wildlife photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Sami Al-Harbi</h6>
                {/* Job */}
                <span className="text-orange">Photo editing expert</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Fares Al Ali</h6>
                {/* Job */}
                <span className="text-orange">Photographic artist</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Bassem El Masry</h6>
                {/* Job */}
                <span className="text-orange">Art photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Rami Al-Khatib</h6>
                {/* Job */}
                <span className="text-orange">macro photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Faisal Al-Dossari</h6>
                {/* Job */}
                <span className="text-orange">Aerial photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Mansour Al-Zahrani</h6>
                {/* Job */}
                <span className="text-orange">wedding photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Tariq Al-Nuaimi</h6>
                {/* Job */}
                <span className="text-orange">Architectural photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Louay Al Saleh</h6>
                {/* Job */}
                <span className="text-orange">commercial photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Majed Al-Qahtani</h6>
                {/* Job */}
                <span className="text-orange">Studio photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Ahmed Al-Shehri</h6>
                {/* Job */}
                <span className="text-orange">Sports photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Daham Al-Husseini</h6>
                {/* Job */}
                <span className="text-orange">visual artist</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold"> Yasser Al-Otaibi</h6>
                {/* Job */}
                <span className="text-orange">Travel photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Abdullah Al-Ghamdi</h6>
                {/* Job */}
                <span className="text-orange">Real estate photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Naif Al-Mutairi</h6>
                {/* Job */}
                <span className="text-orange">newborn photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Sultan Al-Rajhi</h6>
                {/* Job */}
                <span className="text-orange"> photographer</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold">Technical expert</h6>
                {/* Job */}
                <span className="text-orange">Karim Al-Fahd</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold"> Fahad Al-Subaie</h6>
                {/* Job */}
                <span className="text-orange">Equipment references</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
            <div className="col-6">
              {/* Card */}
              <div className="photographer-card d-flex justify-content-center align-items-center flex-column gap-3">
                {/* Image */}
                <div className="image-card position-relative">
                  <img className="" src={photo1} alt="" />
                  <span className="check-icon rounded-circle">
                    <i class="fa-regular fa-circle-check text-orange rounded-circle "></i>
                  </span>
                </div>
                {/* name */}
                <h6 className="text-white fw-bold"> Rashid Al-Jasser</h6>
                {/* Job */}
                <span className="text-orange">visual artist</span>
                {/*Contact Links  */}
                <div className="photographer-links d-flex justify-content-center align-items-center gap-2">
                  <span>
                    <i class="fa-brands fa-linkedin-in"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-github"></i>
                  </span>
                  <span>
                    <i class="fa-brands fa-x-twitter"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact US */}
      <section className="contact-us text-center d-flex justify-content-center align-items-center flex-column gap-3 py-5">
        <h2 className="text-white fw-bold">
          Do you have questions? Let's talk!
        </h2>
        <p className="text-white-50 fw-bold ">
          We'd love to hear from you. Whether you have a question about our
          content, want to contribute, or just want to say hello, feel free to
          get in touch.
        </p>
        <div className="contact-btn d-flex justify-content-center align-items-center gap-3 ">
          <button>
            <Link to="/blog">Browse articles</Link>
          </button>
          <button>
            <Link>Contact Us</Link>
          </button>
        </div>
      </section>
    </>
  );
}
