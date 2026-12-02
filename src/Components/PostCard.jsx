import React from "react";
import { Link } from "react-router";

export default function PostCard({ post }) {
  return (
    <>
      <Link className="text-decoration-none" to={`/blog/${post.slug}`}>
        <article className="container-fluid card mb-3 w-100">
          <div className="row g-0">
            <div className="col-md-7">
              <div className="card-body mt-3">
                <h6 className="card-title text-secondary small d-flex justify-content-between align-items-center">
                  <span>
                    {post.readTime}
                    <i className="fa-regular fa-clock ms-2 me-3 "></i>
                  </span>
                  <span className="light-badge ">{post.category}</span>
                </h6>
                <h3 className="card-header mb-2">{post.title}</h3>
                <p className="card-text">
                  <small className="text-secondary">{post.excerpt}</small>
                </p>
                <div className="d-flex justify-content-between align-items-center ">
                  <h6 className="read-artical">
                    <i className="fa-solid fa-arrow-left-long me-1 fw-bold "></i>
                    <span className="move-to-about">Read the artical</span>
                  </h6>
                  <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                    <div className="mt-3">
                      <h6 className="text-white fw-bold small mb-1">
                        {post.author.name}
                      </h6>
                      <p className="text-secondary small">
                        {new Date(post.date).toLocaleDateString("en-Us", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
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
                alt={post.title}
              />
              {post.featured && (
                <span className="special-badge small fw-bold">
                  distinct
                  <i className="fa-solid fa-star text-white ms-2"></i>
                </span>
              )}
            </div>
          </div>
        </article>
      </Link>
      {/* <article className="card mb-3" key={post.id}>
        <div className="row g-0">
          <div className="col-md-7">
            <div className="card-body mt-3">
              <h6 className="card-title text-secondary small">
                {post.readTime}
                <i className="fa-regular fa-clock ms-2 me-3"></i>
                <span className="light-badge">{post.category}</span>
              </h6>

              <h3 className="card-header mb-2">{post.title}</h3>

              <p className="card-text">
                <small className="text-secondary">{post.excerpt}</small>
              </p>

              <div className="d-flex justify-content-between align-items-center">
                <h6 className="read-article">
                  <i className="fa-solid fa-arrow-left-long me-1 fw-bold"></i>
                  <span className="move-to-about">اقرأ المقال</span>
                </h6>

                <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                  <div className="mt-3">
                    <h6 className="text-white fw-bold small mb-1">
                      {post.author.name}
                    </h6>
                    <p className="text-secondary small">
                      {new Date(post.date).toLocaleDateString("ar-EG", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="imag w-25 position-relative d-flex align-items-center me-3">
                    <img
                      className="rounded-circle"
                      src={post.author.avatar}
                      alt={post.author.name}
                    />
                    <span className="notification-sign"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-5 position-relative">
            <img
              src={post.image}
              className="img-fluid rounded-start"
              alt={post.title}
            />
            {post.featured && (
              <span className="special-badge small fw-bold">
                مميز
                <i className="fa-solid fa-star text-white ms-2"></i>
              </span>
            )}
          </div>
        </div>
      </article> */}
    </>
  );
}
