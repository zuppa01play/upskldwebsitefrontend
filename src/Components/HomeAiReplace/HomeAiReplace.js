import React, { useEffect, useRef, useState } from "react";
import { track } from "../../analytics";
import { Link } from "react-router-dom";
import "./HomeAiReplace.css";
import courses from "./courseData";

/* decorative shapes for the parallax background.
   k = how far the shape travels as you scroll (px). Negative moves the other way. */
const shapes = [
  { type: "ring", top: "6%", left: "4%", size: 90, k: -120 },
  { type: "dot", top: "14%", left: "46%", size: 16, k: 90 },
  { type: "plus", top: "10%", left: "88%", size: 34, k: -70 },
  { type: "diamond", top: "34%", left: "93%", size: 26, k: 130 },
  { type: "ring_gold", top: "48%", left: "2%", size: 54, k: 110 },
  { type: "dot_gold", top: "62%", left: "52%", size: 14, k: -100 },
  { type: "plus", top: "76%", left: "7%", size: 28, k: 80 },
  { type: "ring", top: "82%", left: "90%", size: 110, k: -140 },
  { type: "diamond", top: "90%", left: "36%", size: 22, k: -60 },
];

/* ---------- Page ---------- */

const HomeAiReplace = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  // parallax: write scroll progress (-1 … 1) into a CSS variable, no re-renders
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.style.setProperty("--p", "0");
      return undefined;
    }

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height / 2;
      const progress = (vh / 2 - center) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, progress));
      node.style.setProperty("--p", clamped.toFixed(4));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // reveal on first view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`home_course_ho_pg_section ${inView ? "home_course_ho_pg_in" : ""}`}
      id="courses"
    >
      {/* ---------- Parallax background ---------- */}
      <div className="home_course_ho_pg_bg" aria-hidden="true">
        <span className="home_course_ho_pg_blob home_course_ho_pg_blob_one"></span>
        <span className="home_course_ho_pg_blob home_course_ho_pg_blob_two"></span>
        <span className="home_course_ho_pg_blob home_course_ho_pg_blob_three"></span>
        <span className="home_course_ho_pg_dots"></span>
        <span className="home_course_ho_pg_lines"></span>
        {shapes.map((shape, i) => (
          <span
            key={i}
            className={`home_course_ho_pg_shape home_course_ho_pg_shape_${shape.type}`}
            style={{
              top: shape.top,
              left: shape.left,
              width: shape.size,
              height: shape.size,
              "--k": shape.k,
            }}
          >
            {shape.type === "plus" && (
              <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 4v16M4 12h16" />
              </svg>
            )}
          </span>
        ))}
      </div>

      <div className="home_course_ho_pg_container">
        {/* ---------- Header ---------- */}
        <div className="home_course_ho_pg_head">
          <span className="home_course_ho_pg_eyebrow">Courses we offer</span>
          <h2 className="home_course_ho_pg_title">
            Explore our AI courses
          </h2>
          <p className="home_course_ho_pg_desc">
            Open a course to compare levels and pricing.
          </p>
        </div>

        {/* ---------- Cards ---------- */}
        <div className="home_course_ho_pg_grid">
          {courses.map((course, index) => {
            const levels = course.tiers
              .filter((tier) => tier.name !== "Guided cohort")
              .map((tier) => tier.name)
              .join(" + ");

            return (
              <div
                key={course.id}
                className="home_course_ho_pg_cell"
                style={{ "--i": index, "--k": course.k }}
              >
                <Link
                  className="home_course_ho_pg_card_link"
                  to={`/courses/${course.id}`}
                  aria-label={`View details for ${course.title}`}
                >
                  <article className="home_course_ho_pg_card">
                    <div className="home_course_ho_pg_card_top">
                      <span className="home_course_ho_pg_card_number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="home_course_ho_pg_card_arrow" aria-hidden="true">
                        →
                      </span>
                    </div>
                    <span className="home_course_ho_pg_card_levels">{levels}</span>
                    <span
                      className={`home_course_ho_pg_status ${
                        course.liveEnrollment ? "home_course_ho_pg_status_live" : ""
                      }`}
                    >
                      {course.enrollmentLabel ||
                        (course.liveEnrollment ? "Live enrollment open" : "Upcoming")}
                    </span>
                    <h3 className="home_course_ho_pg_card_title">{course.title}</h3>
                    <p className="home_course_ho_pg_card_description">
                      {course.blurb || course.description}
                    </p>
                  </article>
                </Link>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HomeAiReplace;