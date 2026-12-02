import React from "react";
import { Link } from "react-router";

export default function PostCardGrid({ post }) {
  return (
    <>
      <Link className="text-decoration-none" to={`/blog/${post.slug}`}>
        <article className="container-fluid">
          <div className="latest-card mt-4">
            <div className="latest-card-img position-relative">
              <img src={post.image} className="card-img-top" alt={post.title} />
              <span className="m-3 position-absolute end-0 top-0 text-white rounded-pill p-2 bg-black text-center small fw-bold">
                {post.category}
              </span>
              <div className="latest-card-body mb-3 p-3 border-bottom  border-1 border-secondary">
                <h6 className="latest-card-title my-2 text-secondary">
                  {new Date(post.date).toLocaleDateString("en-Us", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                  <span className="mx-2 fs-4 fw-bold text-secondary">.</span>9
                  {post.readTime} <i className="fa-regular fa-clock ms-2"></i>
                </h6>
                <h4 className="latest-card-header fw-bold">{post.title}</h4>
                <p className="latest-card-text text-secondary small">
                  {post.excerpt}
                </p>
              </div>
              <div className="px-3 d-flex justify-content-between align-items-center ">
                <h6 className="read-artical-icon">
                  <i className="fa-solid fa-chevron-left  fw-bold "></i>
                </h6>
                <div className="photographer-info d-flex justify-content-center align-items-center gap-2">
                  <div className="mt-3">
                    <h6 className="text-white fw-bold small mb-1">
                      {post.author.name}
                    </h6>
                    <p className="text-secondary small">Visual artist</p>
                  </div>
                  <div className="artist-imag w-25 position-relative d-flex  align-items-center me-3">
                    <img
                      className="border border-1 border-secondary-subtle rounded-circle  "
                      src={post.author.avatar}
                      alt={post.author.name}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </>
  );
}
