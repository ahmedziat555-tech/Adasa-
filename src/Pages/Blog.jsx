import React, { useState } from "react";

import PostCard from "../Components/PostCard";
import { Link, NavLink, useSearchParams } from "react-router";
import PostCardGrid from "../Components/PostCardGrid";
// data is { posts , categories , siteInfo}
/**
 * Posts
 *    {
      "id": 1,
      "slug": "mastering-golden-hour-photography",
      "title": "إتقان تصوير الساعة الذهبية: دليل شامل",
      "excerpt": "تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.",
      "content": "الساعة الذهبية هي أكثر الأوقات سحراً للتصوير الفوتوغرافي. ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعماً ودافئاً وساحراً.\n\n## لماذا الساعة الذهبية؟\n\nالضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجاً طبيعياً والمناظر الطبيعية تتحول إلى لوحات فنية.\n\n## التحضير المسبق\n\nخطط لجلسة التصوير مسبقاً. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك. وصل قبل 30 دقيقة لاختيار أفضل زاوية.\n\n## إعدادات الكاميرا\n\nاستخدم ISO منخفض للحصول على أقل ضوضاء. فتحة العدسة تعتمد على ما تريد: f/1.8-f/2.8 للبورتريهات مع خلفية ضبابية، أو f/8-f/11 للمناظر الطبيعية الحادة.\n\n## التكوين الفني\n\nضع الشمس خلف موضوعك للحصول على تأثير الإضاءة الخلفية الساحر. أو استخدمها كمصدر جانبي لإبراز الملمس والعمق.\n\n## الخلاصة\n\nالساعة الذهبية هي هدية للمصورين. استغلها جيداً وستحصل على صور لا تُنسى تتميز بجمالها الطبيعي.",
      "category": "إضاءة",
      "author": {
        "name": "سالم أحمد",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        "role": "مصور محترف"
      },
      "image": "https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&h=400&fit=crop",
      "date": "2026-01-15",
      "readTime": "8 دقائق للقراءة",
      "featured": true,
      "tags": ["إضاءة", "الساعة الذهبية", "تصوير خارجي"]
    },




 * categories
    { "name": "إضاءة", "count": 3, "color": "emerald" },

*
*
*
     *siteInfo
       "name": "عدسة",
    "tagline": "عالم التصوير الفوتوغرافي",
    "description": "مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.",
    "email": "hello@adasah.com",
    "social": {
      "twitter": "https://twitter.com/adasah",
      "github": "https://github.com/adasah",
      "linkedin": "https://linkedin.com/company/adasah",
      "youtube": "https://youtube.com/@adasah"
    } 
 */
export default function Blog({ data: { posts, categories, siteInfo } }) {
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";
  const page = Number(searchParams.get("page")) || 1;
  const postPerPage = 6;
  const start = (page - 1) * postPerPage;
  const [view, setView] = useState("list");
  let filteredPosts;
  if (selectedCategory === "all") {
    filteredPosts = posts;
  } else {
    filteredPosts = posts.filter((post) => post.category === selectedCategory);
  }
  const visablePosts = filteredPosts.slice(start, start + postPerPage);
  const totalPages = Math.ceil(filteredPosts.length / postPerPage);
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }
  const buildLink = (pageNum) =>
    selectedCategory === "all"
      ? `/blog?page=${pageNum}`
      : `/blog?category=${selectedCategory}&page=${pageNum}`;
  return (
    <>
      <section className="py-5">
        <div className=" border-bottom border-1 border-secondary pt-5 pb-3">
          {/* Header */}
          <div className="our-blog ">
            <div className="blog-badge p-2  border-orange text-orange fs-6 rounded-pill text-center d-flex justify-content-center align-items-center">
              Our blog
              <span className="sign plus"></span>
            </div>
            <h3 className="fw-bold">
              Explore <span className="articals-title">our articles</span>
            </h3>
            <p className="text-secondary fw-bold text-center">
              Discover the lessons, insights, and best practices for modern
              development.
            </p>
          </div>
          {/* Search  */}
          <div className="search-box">
            <input type="search" placeholder="Search the articles..." />
            <i className="fa-solid fa-magnifying-glass text-secondary"></i>
          </div>
          {/* Categories Name */}
          <div className="categories-btn d-flex justify-content-center align-items-center gap-3">
            <Link
              to="/blog"
              className={`text-decoration-none ${selectedCategory === "all" ? "active" : ""}`}
            >
              All articles
            </Link>

            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/blog?category=${cat.name}`}
                className={`text-decoration-none ${selectedCategory === cat.name ? "active" : ""}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Categories content */}
        <div className="categories-content">
          {/* Categories view and Number */}
          <div className="pt-3 d-flex justify-content-between align-items-center">
            {/* Grid List Icon Action */}
            <div className="grid-list-view">
              <span
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
              >
                <i className="fa-solid fa-bars"></i>
              </span>
              <span
                onClick={() => setView("grid")}
                className={view === "grid" ? "active" : ""}
              >
                <i className="fa-solid fa-table-cells-large"></i>
              </span>
            </div>
            {/* Articles Number */}
            <p className="text-secondary small">
              View{" "}
              <span className="text-white fw-bold">{filteredPosts.length}</span>{" "}
              articles
            </p>
          </div>
          {/* Categories Body */}
          <article className="mt-4">
            {/* Component */}
            {visablePosts.map((post) =>
              view === "list" ? (
                <PostCard post={post} key={post.id} />
              ) : (
                <PostCardGrid post={post} key={post.id} />
              ),
            )}
            {visablePosts.length === 0 && (
              <p className="text-secondary text-center">No articles found.</p>
            )}
          </article>
          {/* Pagination */}
          <div className="d-flex justify-content-center align-items-center gap-1">
            <span className="page-number">
              <Link
                className={`text-decoration-none ${page === 1 ? "disabled" : ""}`}
                to={buildLink(Math.max(1, page - 1))}
              >
                <i className="fa-solid fa-chevron-left"></i>
              </Link>
            </span>

            {pages.map((num) => (
              <span className="page-number" key={num}>
                <Link
                  className={`text-decoration-none ${page === num ? "active" : ""}`}
                  to={buildLink(num)}
                >
                  {num}
                </Link>
              </span>
            ))}

            <span className="page-number">
              <Link
                className={`text-decoration-none ${page === totalPages ? "disabled" : ""}`}
                to={buildLink(Math.min(totalPages, page + 1))}
              >
                <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
