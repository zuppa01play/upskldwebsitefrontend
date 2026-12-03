import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import courses from "./courseData";
import "./CourseDetailsPage.css";

const CourseDetailsPage = () => {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === courseId);

  if (!course) return <Navigate to="/#courses" replace />;

  return (
    <>
      <Helmet>
        <title>{course.title} | Upskld AI</title>
        <meta name="description" content={course.description} />
        <link rel="canonical" href={`https://upskldai.com/courses/${course.id}`} />
        <meta property="og:url" content={`https://upskldai.com/courses/${course.id}`} />
      </Helmet>

      <main className="course_details_pg">
        <div className="course_details_pg_container">
          <Link className="course_details_pg_back" to="/#courses">
            <span aria-hidden="true">←</span> All courses
          </Link>

          <header className="course_details_pg_header">
            <span className="course_details_pg_eyebrow">Course details</span>
            <h1 className="course_details_pg_title">{course.title}</h1>
            <p className="course_details_pg_description">{course.description}</p>
          </header>

          <section aria-labelledby="course-details-options">
            <div className="course_details_pg_section_head">
              <h2 id="course-details-options">Learning options and prices</h2>
              <p>Select the format that suits you.</p>
            </div>

            <div className="course_details_pg_tiers">
              {course.tiers.map((tier) => (
                <article key={tier.name} className="course_details_pg_tier">
                  <header className="course_details_pg_tier_header">
                    <h3>{tier.name}</h3>
                    <span>{tier.details}</span>
                  </header>

                  <dl className="course_details_pg_prices">
                    {tier.prices.map((price) => (
                      <div key={price.format} className="course_details_pg_price">
                        <dt>{price.format}</dt>
                        <dd>{price.amount}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <section className="course_details_pg_curriculum" aria-labelledby="course-details-curriculum">
            <div className="course_details_pg_section_head">
              <h2 id="course-details-curriculum">Course modules</h2>
              <p>Explore what you’ll learn at each level.</p>
            </div>

            {course.tiers
              .filter((tier) => tier.modules && tier.modules.length > 0)
              .map((tier) => (
                <section key={tier.name} className="course_details_pg_level">
                  <h3>
                    {tier.name === "Guided cohort" ? "Guided cohort experience" : `${tier.name} modules`}
                  </h3>
                  <ol className="course_details_pg_modules">
                    {tier.modules.map((module, index) => (
                      <li key={module.title} className="course_details_pg_module">
                        <span className="course_details_pg_module_number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h4>{module.title}</h4>
                          {module.description && <p>{module.description}</p>}
                        </div>
                      </li>
                    ))}
                  </ol>
                  {tier.bonus && (
                    <div className="course_details_pg_bonus">
                      <span aria-hidden="true">+</span>
                      <div>
                        <h4>Bonus: {tier.bonus.title}</h4>
                        {tier.bonus.description && <p>{tier.bonus.description}</p>}
                      </div>
                    </div>
                  )}
                </section>
              ))}
          </section>
        </div>
      </main>
    </>
  );
};

export default CourseDetailsPage;
