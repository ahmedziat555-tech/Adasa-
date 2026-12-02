import React from "react";
import { Link, useParams } from "react-router";
import PostCardGrid from "./PostCardGrid";
import data from "../assets/Posts/posts.json";

export default function PostDetails({ posts }) {
  const { slug } = useParams();
  const postDetails = posts.find((post) => post.slug === slug);
  if (!postDetails) {
    return <p>Article Not Found </p>;
  }

  // ==============
  // Content text intro == First Text , rest == Other Text
  const [intro, ...rest] = postDetails.content.split("\n\n## ");

  const sections = rest.map((block, i) => {
    const [title, ...paragraphs] = block.split("\n\n");
    return {
      id: `section-${i + 1}`,
      title,
      text: paragraphs.join("\n\n"),
    };
  });

  return (
    <>
      <main className="post-page" dir="rtl">
        {/* 1. HERO */}
        <header
          className="post-hero"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(70, 68, 68, 0.15), #131313 97%), url("${postDetails.image}")`,
          }}
        >
          <div className="post-hero__inner container-fluid">
            <nav className="crumbs mb-2" aria-label="Breadcrumb">
              <Link to="/" aria-label="Home">
                <i className="fa-solid fa-house"></i>
              </Link>
              <i className="fa-solid fa-chevron-left crumbs__sep"></i>
              <Link to="/blog">Blog</Link>
              <i className="fa-solid fa-chevron-left crumbs__sep"></i>
              <Link
                to={`/blog?category=${postDetails.category}`}
                className="crumbs__current"
              >
                {postDetails.category}
              </Link>
            </nav>

            <div className="post-meta">
              <Link to={`/blog?category=${postDetails.category}`}>
                <span className="post-badge">{postDetails.category}</span>
              </Link>
              <span>
                <i className="fa-regular fa-calendar"></i>{" "}
                {new Date(postDetails.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span>
                <i className="fa-regular fa-clock"></i> {postDetails.readTime}
              </span>
            </div>

            <h1 className="post-title ">{postDetails.title}</h1>

            <div className="author-chip">
              <img
                src={postDetails.author.avatar}
                alt={postDetails.author.name}
              />
              <div>
                <strong>{postDetails.author.name}</strong>
                <span>{postDetails.author.role}</span>
              </div>
            </div>
          </div>
        </header>

        {/* 2. TWO-COLUMN LAYOUT */}
        <div className="post-layout">
          {/* SIDE COLUMN */}
          <aside className="post-aside">
            {/* Table of contents */}
            <section className="p-card">
              <div className="p-card__head">
                <span className="icon-box">
                  <i className="fa-solid fa-list-ul"></i>
                </span>
                <h2>Article Contents</h2>
              </div>

              <ol className="toc">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>
                      <span className="toc__num">{i + 1}</span> {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            {/* Date and reading time */}
            <section className="p-card stat-row">
              <div className="stat">
                <i className="fa-regular fa-calendar"></i>
                <strong>
                  {new Date(postDetails.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                  })}
                </strong>
                <span>Publication date</span>
              </div>
              <div className="stat">
                <i className="fa-regular fa-clock"></i>
                <strong>{postDetails.readTime}</strong>
                <span>Reading time</span>
              </div>
            </section>

            {/* Subscribe */}
            <section className="p-card p-card--accent cta">
              <span className="icon-box icon-box--lg">
                <i className="fa-solid fa-envelope"></i>
              </span>
              <h3>Don't miss our latest updates</h3>
              <p className="text-secondary">
                Subscribe to receive the latest articles
              </p>
              <Link to="/blog" className="btn-orange text-white">
                Browse more
              </Link>
            </section>
          </aside>

          {/* MAIN COLUMN */}
          <div className="post-main">
            <blockquote className="post-quote">
              {postDetails.excerpt}
            </blockquote>

            <article className="post-body pt-5">
              <p className="post-intro">{intro}</p>

              {sections.map((s) => (
                <section className="pt-5" id={s.id} key={s.id}>
                  <h2>
                    <span className="icon-box">
                      <i className="fa-solid fa-camera"></i>
                    </span>
                    {s.title}
                  </h2>
                  <p>{s.text}</p>
                </section>
              ))}
            </article>

            {/* Tags */}
            <section className="tags p-card ">
              <div className="p-card__head">
                <span className="icon-box">
                  <i className="fa-solid fa-tags"></i>
                </span>
                <h2>Tags</h2>
              </div>
              <div className="tag-list">
                {postDetails.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Share */}
            <section className="p-card share">
              <div className="p-card__head">
                <span className="icon-box">
                  <i className="fa-solid fa-share-nodes"></i>
                </span>
                <h2>Share this article</h2>
              </div>
              <div className="share__btns">
                <button
                  className="shany-icon"
                  type="button"
                  aria-label="Copy link"
                >
                  <i className="fa-solid fa-link"></i>
                </button>
                <button
                  className="whatsapp-icon"
                  type="button"
                  aria-label="Share on WhatsApp"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </button>
                <button
                  className="linkedin-icon"
                  type="button"
                  aria-label="Share on LinkedIn"
                >
                  <i className="fa-brands fa-linkedin-in"></i>
                </button>
                <button
                  className="twitter-icon"
                  type="button"
                  aria-label="Share on X"
                >
                  <i className="fa-brands fa-x-twitter"></i>
                </button>
              </div>
            </section>

            {/* Author */}
            <section className="p-card author-card">
              <img
                src={postDetails.author.avatar}
                alt={postDetails.author.name}
              />
              <div>
                <small>ARTICLE AUTHOR</small>
                <h3>{postDetails.author.name}</h3>
                <span>{postDetails.author.role}</span>
                <p>Author bio goes here.</p>
              </div>
            </section>
          </div>
        </div>

        {/* 3. RELATED ARTICLES */}
        <section className="related">
          <div className="related__head">
            <div className="related__title">
              <span className="icon-photos">
                <i className="fa-solid fa-images"></i>
              </span>
              <div>
                <h2>Articles you might like</h2>
                <p>Explore more premium content</p>
              </div>
            </div>
            <span className="related__all">
              <Link to="/blog">
                View all <i className="fa-solid fa-arrow-left-long me-2"></i>
              </Link>
            </span>
          </div>

          <div className="related__grid">
            {/* PostCardGrid components go here later */}
            {posts
              .filter(
                (p) =>
                  p.category === postDetails.category &&
                  p.slug !== postDetails.slug,
              )
              .slice(0, 3)
              .map((post) => (
                <PostCardGrid post={post} key={post.id} />
              ))}
          </div>
        </section>
      </main>
    </>
  );
}
