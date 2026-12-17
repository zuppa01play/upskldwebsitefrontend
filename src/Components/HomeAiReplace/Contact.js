import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { lockScroll, unlockScroll, setBookingOpen } from "../../Components/Openbookingmodal.js";
import "./Contact.css";

// localhost-la irundha local backend (4002), production-la same domain (/api)
const API_BASE =
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === "localhost" ? "http://localhost:4002" : "");

const REQUEST_TIMEOUT = 15000; // 15s
const CLOSE_MS = 220; // CSS exit animation duration-oda match aaganum
const MESSAGE_MAX = 1000; // backend limit-oda match aaganum

// "+91 98765 43210" / "98765 43210"  ->  "9876543210"
const toTenDigits = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length > 10 && digits.startsWith("91") ? digits.slice(-10) : digits;
};

const validationSchema = Yup.object({
  fullName: Yup.string().trim().min(2, "Name is too short").required("Full name is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("indian-mobile", "Enter a valid 10 digit Indian mobile number", (v) =>
      /^[6-9]\d{9}$/.test(toTenDigits(v))
    ),
  email: Yup.string().trim().email("Enter a valid email").required("Email is required"),
  message: Yup.string()
    .trim()
    .max(MESSAGE_MAX, `Message must be within ${MESSAGE_MAX} characters`)
    .required("Please enter your message"),
});

const getErrorMessage = (error) => {
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "Request timed out. Please try again.";
  }
  if (error.response) {
    return error.response.data?.message || "Something went wrong. Please try again.";
  }
  return "Unable to reach the server. Please check your internet connection and try again.";
};

// Usage: {isContactOpen && <Contact course="Course name" onClose={() => setIsContactOpen(false)} />}
const Contact = ({ course = "", onClose }) => {
  const [isClosing, setIsClosing] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState(""); // value irundha thank you screen

  const dialogRef = useRef(null);
  const firstInputRef = useRef(null);
  const successRef = useRef(null);
  const closeTimerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const formik = useFormik({
    initialValues: { fullName: "", phone: "", email: "", message: "" },
    validationSchema,
    onSubmit: async (values) => {
      const email = values.email.trim();
      try {
        const res = await axios.post(
          `${API_BASE}/api/contact`,
          {
            fullName: values.fullName.trim(),
            phone: toTenDigits(values.phone),
            email,
            message: values.message.trim(),
            course,
          },
          { timeout: REQUEST_TIMEOUT }
        );
        if (!res.data?.success) {
          toast.error(res.data?.message || "Something went wrong. Please try again.");
          return;
        }
        setSubmittedEmail(email);
      } catch (error) {
        console.error("Contact submit failed:", error);
        toast.error(getErrorMessage(error));
      }
    },
  });

  const closeModal = useCallback(() => {
    if (closeTimerRef.current) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => onCloseRef.current?.(), CLOSE_MS);
  }, []);

  // page scroll lock + Escape + focus trap
  useEffect(() => {
    const lastFocused = document.activeElement;
    setBookingOpen(true); // auto booking popup idhu mela open aagaadhu
    lockScroll();

    const onKey = (e) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = dialogRef.current.querySelectorAll(
        "button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]"
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    firstInputRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
      unlockScroll();
      setBookingOpen(false);
      lastFocused?.focus?.({ preventScroll: true });
    };
  }, [closeModal]);

  useEffect(() => {
    if (submittedEmail) successRef.current?.focus();
  }, [submittedEmail]);

  const renderError = (name) =>
    formik.touched[name] && formik.errors[name] ? (
      <p id={`contact_pg_${name}_error`} className="contact_pg_error">
        {formik.errors[name]}
      </p>
    ) : null;

  // ella input-kum common props
  const fieldProps = (name) => {
    const hasError = Boolean(formik.touched[name] && formik.errors[name]);
    return {
      id: `contact_pg_${name}`,
      name,
      className: `contact_pg_input ${hasError ? "contact_pg_input_error" : ""}`,
      required: true,
      disabled: formik.isSubmitting,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? `contact_pg_${name}_error` : undefined,
      value: formik.values[name],
      onChange: formik.handleChange,
      onBlur: formik.handleBlur,
    };
  };

  return createPortal(
    <div
      className={`contact_pg_overlay ${isClosing ? "contact_pg_overlay_out" : ""}`}
      onMouseDown={(e) => {
        // backdrop mela click pannina mattum close
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div
        ref={dialogRef}
        className="contact_pg_dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact_pg_title"
      >
        <button type="button" className="contact_pg_close" onClick={closeModal} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {submittedEmail ? (
          <div className="contact_pg_success">
            <div className="contact_pg_success_icon" aria-hidden="true">✓</div>
            <h2 id="contact_pg_title" ref={successRef} tabIndex={-1} className="contact_pg_title">
              Thank you for contacting us!
            </h2>
            <p className="contact_pg_subtitle">
              We have received your message. Our team will contact you shortly by phone, WhatsApp or
              email at <b>{submittedEmail}</b>.
            </p>
            <button type="button" className="contact_pg_submit" onClick={closeModal}>
              Close
            </button>
          </div>
        ) : (
          <>
            <header className="contact_pg_head">
              <h2 id="contact_pg_title" className="contact_pg_title">Contact us</h2>
              <p className="contact_pg_subtitle">
                Tell us what you need and our team will get back to you.
              </p>
              {course && (
                <p className="contact_pg_course">
                  Course: <b>{course}</b>
                </p>
              )}
            </header>

            <form className="contact_pg_form" onSubmit={formik.handleSubmit} noValidate>
              <div className="contact_pg_field">
                <label className="contact_pg_label" htmlFor="contact_pg_fullName">
                  Full name<span className="contact_pg_req">*</span>
                </label>
                <input {...fieldProps("fullName")} ref={firstInputRef} type="text" autoComplete="name" maxLength={100} />
                {renderError("fullName")}
              </div>

              <div className="contact_pg_field">
                <label className="contact_pg_label" htmlFor="contact_pg_phone">
                  Phone / WhatsApp<span className="contact_pg_req">*</span>
                </label>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  maxLength={16}
                  onChange={(e) =>
                    formik.setFieldValue("phone", e.target.value.replace(/[^\d+\s]/g, ""))
                  }
                />
                {renderError("phone")}
              </div>

              <div className="contact_pg_field">
                <label className="contact_pg_label" htmlFor="contact_pg_email">
                  Email<span className="contact_pg_req">*</span>
                </label>
                <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="you@example.com" />
                {renderError("email")}
              </div>

              <div className="contact_pg_field">
                <label className="contact_pg_label" htmlFor="contact_pg_message">
                  Message<span className="contact_pg_req">*</span>
                </label>
                <textarea
                  {...fieldProps("message")}
                  rows={4}
                  maxLength={MESSAGE_MAX}
                  placeholder="How can we help you?"
                />
                {renderError("message")}
              </div>

              <p className="contact_pg_consent">
                By submitting you agree to our{" "}
                <a href="/privacypolicy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>{" "}
                and to be contacted via WhatsApp, email or call.
              </p>

              <button type="submit" className="contact_pg_submit" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? "Sending..." : "Send message"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export default Contact;