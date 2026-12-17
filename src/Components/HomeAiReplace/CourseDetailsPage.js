import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import courses from "./courseData";
import useRazorpay from "../../hooks/useRazorpay";
import Contact from "./Contact";
import "./CourseDetailsPage.css";

const API_BASE =
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === "localhost" ? "http://localhost:4002" : "");

const GST_RATE = 18;

const formatRupees = (amount) =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getGstBreakdown = (courseAmount) => {
  const gstAmount = Math.round(courseAmount * GST_RATE) / 100;
  return {
    courseAmount,
    gstAmount,
    totalAmount: Math.round((courseAmount + gstAmount) * 100) / 100,
  };
};

const CourseDetailsPage = () => {
  const { courseId } = useParams();
  const course = courses.find((item) => item.id === courseId);
  const { pay, loading: payLoading } = useRazorpay();
  const [enrollment, setEnrollment] = useState(null);
  const [details, setDetails] = useState({ name: "", email: "", phone: "", city: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingPayment, setPendingPayment] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  if (!course) return <Navigate to="/#courses" replace />;

  const closeEnrollment = () => {
    setEnrollment(null);
    if (!pendingPayment) {
      setDetails({ name: "", email: "", phone: "", city: "" });
    }
  };

  const enrollmentOption = course.enrollmentOption || {
    tier: "Basic",
    format: "Live",
  };
  const enrollmentCourseName = enrollment
    ? course.enrollmentOption
      ? `${course.title} · ${enrollment.tier.name} · ${enrollment.price.format}`
      : `${course.title} - ${enrollment.tier.name} ${enrollment.price.format}`
    : "";
  const courseAmount = enrollment
    ? Number(enrollment.price.amount.replace(/[^\d]/g, ""))
    : 0;
  const gstBreakdown =
    enrollment && courseAmount > 0
      ? getGstBreakdown(courseAmount)
      : null;

  const submitFreeEnrollment = async () => {
    const response = await fetch(`${API_BASE}/api/student-form`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: details.name.trim(),
        email: details.email.trim(),
        phone: details.phone.trim(),
        city: details.city.trim(),
        role: "Course learner",
        audience: "Courses",
        detailLabel: "Selected course",
        detailKey: "course",
        detail: enrollmentCourseName,
      }),
    });
    const result = await response.json();
    if (!response.ok || result.success === false) {
      throw new Error(result.message || "Could not complete your enrollment.");
    }

    toast.success("Free course enrollment submitted.");
    closeEnrollment();
  };

  const confirmPaidEnrollment = async (paymentData) => {
    setIsSubmitting(true);
    setPendingPayment(paymentData);

    try {
      const response = await fetch(`${API_BASE}/api/course-enroll/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          course: enrollmentCourseName,
          gstRate: GST_RATE,
          gstInclusive: false,
          taxableAmount: gstBreakdown.courseAmount,
          gstAmount: gstBreakdown.gstAmount,
          totalAmount: gstBreakdown.totalAmount,
          name: details.name.trim(),
          email: details.email.trim(),
          phone: details.phone.trim(),
          city: details.city.trim(),
          razorpay_order_id: paymentData.razorpay_order_id,
          razorpay_payment_id: paymentData.razorpay_payment_id,
          razorpay_signature: paymentData.razorpay_signature,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Could not confirm your enrollment.");
      }

      toast.success("Enrollment confirmed. Confirmation emails have been sent.");
      setEnrollment(null);
      setDetails({ name: "", email: "", phone: "", city: "" });
      setPendingPayment(null);
    } catch (error) {
      toast.error(
        `${error.message || "Enrollment confirmation failed."} Your payment succeeded. Retry or contact growth@impactree.ai with payment ID ${paymentData.razorpay_payment_id}.`,
        { autoClose: 12000 }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEnrollmentSubmit = async (event) => {
    event.preventDefault();
    if (!enrollment) return;

    if (pendingPayment) {
      await confirmPaidEnrollment(pendingPayment);
      return;
    }

    const rawAmount = enrollment.price.amount.replace(/[^\d]/g, "");
    if (!rawAmount) {
      toast.error("The course price is invalid. Please contact support.");
      return;
    }

    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || amount < 0) {
      toast.error("The course price is invalid. Please contact support.");
      return;
    }

    if (amount === 0) {
      setIsSubmitting(true);
      try {
        await submitFreeEnrollment();
      } catch (error) {
        toast.error(error.message || "Could not complete your enrollment.");
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setIsSubmitting(true);
    pay({
      amount: gstBreakdown.totalAmount,
      description: course.enrollmentOption
        ? enrollmentCourseName
        : `${course.title} - Basic Live Course`,
      prefill: {
        name: details.name.trim(),
        email: details.email.trim(),
        contact: details.phone.trim(),
      },
      notes: {
        type: "course",
        courseId: course.id,
        courseTitle: course.title,
        course: enrollmentCourseName,
        tier: enrollment.tier.name,
        format: enrollment.price.format,
        gstRate: String(GST_RATE),
        gstInclusive: "false",
        taxableAmount: String(gstBreakdown.courseAmount),
        gstAmount: String(gstBreakdown.gstAmount),
        totalAmount: String(gstBreakdown.totalAmount),
      },
      onSuccess: confirmPaidEnrollment,
      onFailure: (error) => {
        setIsSubmitting(false);
        if (error?.message !== "Payment cancelled") {
          toast.error(
            error?.description || error?.message || "Payment failed. Please try again."
          );
        }
      },
    });
  };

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
            <p
              className={`course_details_pg_status ${
                course.liveEnrollment || course.enrollmentOption
                  ? "course_details_pg_status_live"
                  : ""
              }`}
            >
              {course.enrollmentLabel ||
                (course.liveEnrollment ? "Live enrollment open" : "Upcoming")}
            </p>
          </header>

          <section aria-labelledby="course-details-options">
            <div className="course_details_pg_section_head">
              <h2 id="course-details-options">Learning options and prices</h2>
              <p>Select the format that suits you.</p>
              <p>18% GST is added to paid course prices at checkout.</p>
            </div>

            <div className="course_details_pg_tiers">
              {course.tiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`course_details_pg_tier ${
                    tier.name === "Guided cohort" ? "course_details_pg_tier_guided" : ""
                  }`}
                >
                  <header className="course_details_pg_tier_header">
                    <h3>{tier.name}</h3>
                    <span>
                      {tier.details}
                      {tier.upcoming && " · Upcoming"}
                    </span>
                  </header>

                  <dl className="course_details_pg_prices">
                    {tier.prices.map((price) => (
                      <div key={price.format} className="course_details_pg_price">
                        <dt>
                          {price.format}
                          {course.startDate &&
                            tier.name === "Basic" &&
                            price.format === "Live" && (
                              <span className="course_details_pg_live_schedule">
                                <span>
                                  <strong>Starts:</strong>
                                  <span>{course.startDate}</span>
                                </span>
                                <span>
                                  <strong>Duration:</strong>
                                  <span>{course.duration}</span>
                                </span>
                              </span>
                            )}
                        </dt>
                        <dd>
                          {price.amount}
                          {Number(price.amount.replace(/[^\d]/g, "")) > 0 && (
                            <span className="course_details_pg_gst_suffix">+ GST</span>
                          )}
                          {price.upcoming && (
                            <span className="course_details_pg_upcoming">Upcoming</span>
                          )}
                          {(course.liveEnrollment || course.enrollmentOption) &&
                            tier.name === enrollmentOption.tier &&
                            price.format === enrollmentOption.format && (
                              <button
                                className="course_details_pg_enroll"
                                type="button"
                                aria-label={`Enroll in ${enrollmentOption.tier} ${enrollmentOption.format} course for ${course.title}`}
                                disabled={payLoading}
                                onClick={() => setEnrollment({ tier, price })}
                              >
                                Enroll
                              </button>
                            )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <div className="contact_pg_cta">
            <span className="contact_pg_cta_text">Want a custom discount on this course?</span>
            <button
              type="button"
              className="contact_pg_cta_btn"
              onClick={() => setIsContactOpen(true)}
            >
              Contact us
            </button>
          </div>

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

      {isContactOpen && (
        <Contact course={course.title} onClose={() => setIsContactOpen(false)} />
      )}

      {enrollment && (
        <div className="course_enroll_modal_backdrop">
          <section
            className="course_enroll_modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-enroll-title"
          >
            <h2 id="course-enroll-title">Enroll in {course.title}</h2>
            <p className="course_enroll_modal_course">
              Selected course: <strong>{`${enrollment.tier.name} ${enrollment.price.format}`}</strong>
              <span>{enrollment.price.amount}</span>
            </p>
            {gstBreakdown && (
              <dl className="course_enroll_gst_breakdown">
                <div>
                  <dt>Course price</dt>
                  <dd>{formatRupees(gstBreakdown.courseAmount)}</dd>
                </div>
                <div>
                  <dt>GST ({GST_RATE}%)</dt>
                  <dd>{formatRupees(gstBreakdown.gstAmount)}</dd>
                </div>
                <div className="course_enroll_gst_total">
                  <dt>Total to pay</dt>
                  <dd>{formatRupees(gstBreakdown.totalAmount)}</dd>
                </div>
              </dl>
            )}
            <form onSubmit={handleEnrollmentSubmit}>
              <label>
                Name
                <input
                  autoComplete="name"
                  name="name"
                  required
                  value={details.name}
                  disabled={Boolean(pendingPayment)}
                  onChange={(event) =>
                    setDetails((current) => ({ ...current, name: event.target.value }))
                  }
                />
              </label>
              <label>
                Email
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  required
                  value={details.email}
                  disabled={Boolean(pendingPayment)}
                  onChange={(event) =>
                    setDetails((current) => ({ ...current, email: event.target.value }))
                  }
                />
              </label>
              <label>
                Phone number
                <input
                  autoComplete="tel"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10 digit Indian mobile number"
                  maxLength="10"
                  required
                  value={details.phone}
                  disabled={Boolean(pendingPayment)}
                  onChange={(event) =>
                    setDetails((current) => ({ ...current, phone: event.target.value }))
                  }
                />
              </label>
              <label>
                City / place
                <input
                  autoComplete="address-level2"
                  name="city"
                  required
                  value={details.city}
                  disabled={Boolean(pendingPayment)}
                  onChange={(event) =>
                    setDetails((current) => ({ ...current, city: event.target.value }))
                  }
                />
              </label>
              <div className="course_enroll_modal_actions">
                <button
                  type="button"
                  className="course_enroll_cancel"
                  disabled={isSubmitting || payLoading}
                  onClick={closeEnrollment}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="course_details_pg_enroll"
                  disabled={isSubmitting || payLoading}
                >
                  {isSubmitting
                    ? pendingPayment
                      ? "Confirming enrollment..."
                      : "Starting payment..."
                    : pendingPayment
                    ? "Retry confirmation"
                    : Number(enrollment.price.amount.replace(/[^\d]/g, "")) === 0
                    ? "Complete free enrollment"
                    : "Continue to payment"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
};

export default CourseDetailsPage;