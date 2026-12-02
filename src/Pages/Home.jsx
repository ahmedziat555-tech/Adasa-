import React from "react";
import photo1 from "../assets/photo-1.jpg";
import photo2 from "../assets/photo-2.jpg";
import photo3 from "../assets/photo-3.jpg";
import photographer1 from "../assets/photographer1.jpg";
import nature from "../assets/nature.jpg";
import sky from "../assets/sky-photo.jpg";
import photo4 from "../assets/photo-4.jpg";
import photo6 from "../assets/photo-6.jpg";
import photo7 from "../assets/photo-7.jpg";
import photo8 from "../assets/photo-8.jpg";
import photo9 from "../assets/photo-9.jpg";
import photo10 from "../assets/photo-10.jpg";
import data from "../assets/Posts/posts.json";
import { Link } from "react-router";
import PostCard from "../Components/PostCard";
import PostCardGrid from "../Components/PostCardGrid";

export default function Home() {
  let visablePosts;
  visablePosts = data.categories.map((cat) => {
    return data.posts.find((post) => post.category === cat.name);
  });
  return (
    <>
      {/* Discover Of Photography */}
      <section className="discover-photography pt-5">
        {/* Box */}
        <div className="box container-lg container-fluid d-flex justify-content-center align-items-center flex-column gap-3  mt-4 min-vh-100">
          {/* Badge */}
          <div className="box-badge  border-orange text-orange h6  rounded-pill px-2 py-3 d-flex justify-content-center align-items-center text-center">
            Welcome to Lens <span className="sign plus"></span>
            <span className="sign"></span>
          </div>
          {/* Box Header */}
          <h1 className="fw-bold text-white text-center">
            Discover <span className="text-orange">the art</span> <br />
            of photography
          </h1>
          <p className="text-white-50 text-center">
            Immerse yourself in professional secrets and practical tips to
            develop your
            <br /> photography skills.
          </p>
          {/* Button */}
          <div className="d-flex justify-content-center align-items-center gap-4">
            <Link className="text-decoration-none" to="/about">
              <button className="info-btn text-center  fw-bold  rounded-pill p-2 px-3">
                <a className=" text-decoration-none ">
                  Learn More
                  <i className="fa-solid fa-circle-info ms-1 fw-bold "></i>
                </a>
              </button>
            </Link>
            <Link className="text-decoration-none" to="/blog">
              <button className="explore-btn text-center  fw-bold  rounded-pill p-2 px-3">
                <a className=" text-decoration-none text-white">
                  <i className="fa-solid fa-arrow-left-long me-1 fw-bold "></i>
                  Explore the articles
                </a>
              </button>
            </Link>
          </div>
          {/* Summary Badge */}
          <div className="d-flex justify-content-center align-items-center gap-3 w-100 mt-5">
            <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
              <span className="text-orange">
                <i class="fa-solid fa-pen-nib fs-4 fw-bold"></i>
              </span>
              <span className="text-orange fs-5 fw-bold">6</span>
              <span className="text-secondary small">Writer</span>
            </div>
            <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
              <span className="text-orange">
                <i className="fa-solid fa-folder-open fs-4 fw-bold"></i>
              </span>
              <span className="text-orange fs-5 fw-bold">4</span>
              <span className="text-secondary small">Category</span>
            </div>
            <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
              <span className="text-orange">
                <i className="fa-solid fa-users fs-4 fw-bold"></i>
              </span>
              <span className="text-orange fs-5 fw-bold">+10,000</span>
              <span className="text-secondary small">Reader</span>
            </div>
            <div className="summary-card d-flex justify-content-center align-items-center flex-column gap-2  ">
              <span className="text-orange">
                <i className="fa-solid fa-newspaper fw-bold fs-4"></i>
              </span>
              <span className="text-orange fs-5 fw-bold">+50</span>
              <span className="text-secondary small">Artical</span>
            </div>
          </div>
        </div>
      </section>
      {/* Articals */}
      <section className="articals-selected mb-3">
        {/* Distinct badge */}
        <div className="mb-3 position-relative end-0 d-flex justify-content-end">
          <div className="distinct-badge p-2  border-orange text-orange fs-6 rounded-pill text-center d-flex justify-content-end align-items-center">
            distinct <span className="sign plus"></span>
            <span className="sign"></span>
          </div>
        </div>
        {/* Selected Articles */}
        <div className="container-lg container-fluid">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center ">
            <Link to="/blog" className="text-decoration-none">
              <div className=" p-2 rounded-3 text-center bg-orange">
                <a className="text-decoration-none text-white fs-6 fw-bold">
                  <i className="fa-solid fa-chevron-left me-2"></i>
                  View All
                </a>
              </div>
            </Link>
            <div className="">
              <h2 className="text-white">Selected articles</h2>
              <p className="text-white-50">
                Selected content to kickstart your learning journey
              </p>
            </div>
          </div>
          {/* List Content  */}
          <div className="cards">
            {/* Card 1*/}
            {visablePosts.map((post) => (
              <Link
                className="text-decoration-none"
                to={`/blog?category=${post.category}`}
              >
                <div className="card mb-3 w-100">
                  <div className="row g-0">
                    <div className="col-md-7">
                      <div className="card-body mt-3">
                        <h6 className="card-title text-secondary small">
                          {post.readTime}
                          <i className="fa-regular fa-clock ms-2 me-3 "></i>
                          <span className="light-badge">{post.category}</span>
                        </h6>
                        <h3 className="card-header mb-2">{post.title}</h3>
                        <p className="card-text">
                          <small className="text-secondary">
                            {post.excerpt}
                          </small>
                        </p>
                        <div className="d-flex justify-content-between align-items-center ">
                          <h6 className="read-artical">
                            <i className="fa-solid fa-arrow-left-long me-1 fw-bold "></i>
                            <span className="move-to-about">
                              Read the artical
                            </span>
                          </h6>
                          <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                            <div className="mt-3">
                              <h6 className="text-white fw-bold small mb-1">
                                {post.author.name}
                              </h6>
                              <p className="text-secondary small">
                                {new Date(post.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </p>
                            </div>
                            <div className="imag w-25 position-relative d-flex  align-items-center me-3">
                              <img
                                className=" rounded-circle  "
                                src={post.author.avatar}
                                alt={post.author.name}
                              />
                              <span className="notification-sign "></span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-5 position-relative">
                      <img
                        src={post.image}
                        className="img-fluid  rounded-start"
                        alt="..."
                      />
                      {post.featured && (
                        <span className="special-badge small fw-bold">
                          distinct
                          <i className="fa-solid fa-star text-white ms-2"></i>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <br />
      <br />

      {/* Categories */}
      <section className="categories py-5 border-top border-1 border-secondary">
        {/* Header Text */}
        <div className="d-flex justify-content-center align-items-center flex-column gap-3">
          {/* categories Badge */}
          <div className="category-badge  d-flex justify-content-end align-items-center ">
            Categories <span className="sign plus"></span>
            <span className="sign"></span>
          </div>
          <h1 className="text-white fw-bold ">Explore by topic</h1>
          <p className="text-secondary fs-6 small fw-bold">
            Find content tailored to your interests
          </p>
        </div>
        {/* Content */}
        <div className="container-md container-fluid">
          <div className="row g-3">
            <div className="col-md-3 col-6">
              {/* card */}
              <Link
                className="text-decoration-none"
                to={`/blog/category=${data.categories[3].name}`}
              >
                <div className="category-card d-flex flex-column position-relative">
                  {/* icon */}
                  <div className="icon text-center ">
                    <i class="fa-solid fa-sliders"></i>
                  </div>
                  {/* Category */}
                  <h4 className="text-white my-3">Technology</h4>
                  {/* count Artical */}
                  <span className="artical-count small ">articles5</span>
                  <span className="icon-link text-white position-absolute ">
                    <i className="fa-solid fa-circle-chevron-left"></i>
                  </span>
                </div>
              </Link>
              {/* end card */}
            </div>

            {/* end column */}
            <div className="col-md-3 col-6">
              {/* card */}
              <Link
                className="text-decoration-none"
                to={`/blog/category=${data.categories[2].name}`}
              >
                <div className="category-card  d-flex flex-column position-relative">
                  {/* icon */}
                  <div className="icon text-center ">
                    <i className="fa-solid fa-image"></i>
                  </div>
                  {/* Category */}
                  <h4 className="text-white my-3">landscapes</h4>
                  {/* count Artical */}
                  <span className="artical-count small ">articles2</span>
                  <span className="icon-link text-white position-absolute ">
                    <i className="fa-solid fa-circle-chevron-left"></i>
                  </span>
                </div>
              </Link>
              {/* end card */}
            </div>

            {/* end column */}
            <div className="col-md-3 col-6">
              {/* card */}
              <Link
                className="text-decoration-none"
                to={`/blog/category=${data.categories[1].name}`}
              >
                <div className="category-card  d-flex flex-column position-relative">
                  {/* icon */}
                  <div className="icon text-center ">
                    <i class="fa-solid fa-user"></i>
                  </div>
                  {/* Category */}
                  <h4 className="text-white my-3">Portrait</h4>
                  {/* count Artical */}
                  <span className="artical-count small ">articles3</span>
                  <span className="icon-link text-white position-absolute ">
                    <i className="fa-solid fa-circle-chevron-left"></i>
                  </span>
                </div>
              </Link>
              {/* end card */}
            </div>

            {/* end column */}
            <div className="col-md-3 col-6">
              {/* card */}
              <Link
                className="text-decoration-none"
                to={`/blog/category=${data.categories[0].name}`}
              >
                <div className="category-card  d-flex flex-column position-relative">
                  {/* icon */}
                  <div className="icon text-center ">
                    <i class="fa-solid fa-sun"></i>
                  </div>
                  {/* Category */}
                  <h4 className="text-white my-3">lighting</h4>
                  {/* count Artical */}
                  <span className="artical-count small ">articles3</span>
                  <span className="icon-link text-white position-absolute ">
                    <i className="fa-solid fa-circle-chevron-left"></i>
                  </span>
                </div>
              </Link>
              {/* end card */}
            </div>

            {/* end column */}
            <div className="col-md-3 col-6">
              {/* card */}
              <Link
                className="text-decoration-none"
                to={`/blog/category=${data.categories[4].name}`}
              >
                <div className="category-card  d-flex flex-column position-relative">
                  {/* icon */}
                  <div className="icon text-center ">
                    <i class="fa-solid fa-sun"></i>
                  </div>
                  {/* Category */}
                  <h4 className="text-white my-3">equipment</h4>
                  {/* count Artical */}
                  <span className="artical-count small ">articles3</span>
                  <span className="icon-link text-white position-absolute ">
                    <i className="fa-solid fa-circle-chevron-left"></i>
                  </span>
                </div>
              </Link>
              {/* end card */}
            </div>

            {/* end column */}
          </div>
        </div>
      </section>
      <br />
      <br />
      {/* Latest Articles */}
      <section className="latest-articals py-5 border-top border-1 border-secondary">
        {/* Latest Badge */}
        <div className="mb-3 position-relative end-0 d-flex justify-content-end">
          <div className="distinct-badge p-2  border-orange text-orange fs-6 rounded-pill text-center d-flex justify-content-end align-items-center">
            Latest <span className="sign plus"></span>
            <span className="sign"></span>
          </div>
        </div>
        {/* Latest Article Header */}
        <h1 className="mt-4 d-flex justify-content-end align-items-center text-white fw-bold ">
          Latest articles
        </h1>
        <div className="d-flex justify-content-between align-items-center">
          <Link className="text-decoration-none" to="/blog">
            <div className="text-center ">
              <a className="text-decoration-none text-orange fs-6 fw-bold">
                <i className="fa-solid fa-chevron-left me-2"></i>
                View all articles
              </a>
            </div>
          </Link>
          <p className="text-white-50  fw-bold">
            Fresh new content from the printing press
          </p>
        </div>

        {/*Latest Articles Content  */}
        <div className="latest-content ">
          {/* Row */}
          <div className="row g-3">
            {/* Column */}
            <div className="col-6">
              {/* Card */}
              <Link
                className="text-decoration-none"
                to={`/blog/${data.posts.slug}`}
              >
                <PostCardGrid post={visablePosts[3]} key={visablePosts[3].id} />
                {/* <div className="latest-card mt-4">
                  <div className="latest-card-img position-relative">
                    <img src={photo4} className="card-img-top" alt="..." />
                    <span className="m-3 position-absolute end-0 top-0 text-white rounded-pill p-2 bg-black text-center small fw-bold">
                      Technologies
                    </span>
                    <div className="latest-card-body mb-3 p-3 border-bottom  border-1 border-secondary">
                      <h6 className="latest-card-title my-2 text-secondary">
                        January 5, 2026{" "}
                        <span className="mx-2 fs-4 fw-bold text-secondary">
                          .
                        </span>
                        9 minutes to read{" "}
                        <i className="fa-regular fa-clock ms-2"></i>
                      </h6>
                      <h4 className="latest-card-header fw-bold">
                        Rules of photographic composition:
                        <br /> How to make your photos more attractive
                      </h4>
                      <p className="latest-card-text text-secondary small">
                        Learn the basic composition rules that professional
                        photographers use to create visually impactful images.
                      </p>
                    </div>
                    <div className="px-3 d-flex justify-content-between align-items-center ">
                      <h6 className="read-artical-icon">
                        <i className="fa-solid fa-chevron-left  fw-bold "></i>
                      </h6>
                      <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                        <div className="mt-3">
                          <h6 className="text-white fw-bold small mb-1">
                            Laith Mahmoud
                          </h6>
                          <p className="text-secondary small">Visual artist</p>
                        </div>
                        <div className="artist-imag w-25 position-relative d-flex  align-items-center me-3">
                          <img
                            className="border border-1 border-secondary-subtle rounded-circle  "
                            src={photo6}
                            alt="Photographer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              </Link>
              {/* end card */}
            </div>
            {/* End Column */}
            {/* Column */}
            <div className="col-6">
              {/* Card */}
              <Link
                className="text-decoration-none"
                to={`/blog/${data.posts.slug}`}
              >
                <PostCardGrid post={visablePosts[4]} key={visablePosts[4].id} />
                {/* <div className="latest-card mt-4">
                  <div className="latest-card-img position-relative">
                    <img src={photo8} className="card-img-top" alt="..." />
                    <span className="m-3 position-absolute end-0 top-0 text-white rounded-pill p-2 bg-black text-center small fw-bold">
                      Technologies
                    </span>
                    <div className="latest-card-body mb-3 p-3 border-bottom  border-1 border-secondary">
                      <h6 className="latest-card-title my-2 text-secondary">
                        January 8, 2026{" "}
                        <span className="mx-2 fs-4 fw-bold text-secondary">
                          .
                        </span>
                        7 minutes to read{" "}
                        <i className="fa-regular fa-clock ms-2"></i>
                      </h6>
                      <h4 className="latest-card-header fw-bold">
                        Camera setup basics: The exposure triangle
                      </h4>
                      <p className="latest-card-text text-secondary small">
                        Understand the relationship between aperture, shutter
                        speed, and ISO sensitivity for complete control over
                        your images.
                      </p>
                    </div>
                    <div className="px-3 d-flex justify-content-between align-items-center ">
                      <h6 className="read-artical-icon">
                        <i className="fa-solid fa-chevron-left  fw-bold "></i>
                      </h6>
                      <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                        <div className="mt-3">
                          <h6 className="text-white fw-bold small text-end mb-1">
                            Dawood Khaled
                          </h6>
                          <p className="text-secondary small text-end text-nowrap">
                            Photography instructor
                          </p>
                        </div>
                        <div className="artist-imag w-25 position-relative d-flex justify-content-end align-items-center me-3">
                          <img
                            className="border border-1 border-secondary-subtle rounded-circle  "
                            src={photo7}
                            alt="Photographer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              </Link>
              {/* end card */}
            </div>
            {/* End Column */}
            {/* Column */}
            <div className="col-6">
              {/* Card */}
              <Link
                className="text-decoration-none"
                to={`/blog/${data.posts.slug}`}
              >
                <PostCardGrid post={visablePosts[2]} key={visablePosts[2].id} />
                {/* <div className="latest-card mt-4">
                  <div className="latest-card-img position-relative">
                    <img src={photo9} className="card-img-top" alt="..." />
                    <span className="m-3 position-absolute end-0 top-0 text-white rounded-pill p-2 bg-black text-center small fw-bold">
                      equipment
                    </span>
                    <div className="latest-card-body mb-3 p-3 border-bottom  border-1 border-secondary">
                      <h6 className="latest-card-title my-2 text-secondary">
                        January 3, 2026{" "}
                        <span className="mx-2 fs-4 fw-bold text-secondary">
                          .
                        </span>
                        8 minutes to read{" "}
                        <i className="fa-regular fa-clock ms-2"></i>
                      </h6>
                      <h4 className="latest-card-header fw-bold">
                        Mobile photography: How to take professional photos with
                        your phone
                      </h4>
                      <p className="latest-card-text text-secondary small">
                        Discover how to turn your smartphone into a powerful
                        photography tool with these tips and techniques.
                      </p>
                    </div>
                    <div className="px-3 d-flex justify-content-between align-items-center ">
                      <h6 className="read-artical-icon">
                        <i className="fa-solid fa-chevron-left  fw-bold "></i>
                      </h6>
                      <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                        <div className="mt-3">
                          <h6 className="text-white fw-bold small mb-1 text-end">
                            Jamal Abdullah
                          </h6>
                          <p className="text-secondary small text-end ">
                            Photographer and technical reviewer
                          </p>
                        </div>
                        <div className="artist-imag w-25 position-relative  d-flex justify-content-end  align-items-center me-3">
                          <img
                            className="border border-1 border-secondary-subtle rounded-circle  "
                            src={photo10}
                            alt="Photographer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div> */}
              </Link>
              {/* end card */}
            </div>
            {/* End Column */}
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />
      {/* Subsribe */}
      <section className="">
        {/* Card */}
        <div className="subscribe-card d-flex flex-column justify-content-center align-items-center gap-3">
          {/* Icon  */}
          <div className="icon">
            <i className="fa-regular fa-envelope fw-bold"></i>
          </div>
          {/* Title */}
          <h3 className=" ">
            <span className="special-text">Our newsletter</span>Subscribe to
          </h3>
          <p className="text-secondary text-center">
            Get exclusive photography tips and new tutorials delivered straight
            to your <br /> inbox
          </p>
          {/*Content  */}
          <div className="subscribe-content d-flex justify-content-center align-items-center gap-3">
            <button className="">
              <a href="" className="text-decoration-none text-white fw-bold">
                Subscribe now
              </a>
            </button>
            <input type="email" placeholder="Enter Your Email address" />
          </div>
          {/* summary */}
          <div className="subscribe-footer d-flex justify-content-between align-items-center gap-3">
            <p className="text-secondary small">
              Cancel subscription at any time
            </p>
            <p className="text-secondary small">No inconvenience</p>
            <p className="text-secondary small">
              Join over<span className="text-white fw-bold">10,000</span>{" "}
              photographers
            </p>
            <p className="images">
              <img className="me-1" src={photo3} alt="artist" />
              <img className="" src={photo2} alt="artist" />
              <img className="" src={photo1} alt="artist" />
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
