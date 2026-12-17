import React, { useEffect, useRef, useState } from "react";
import { track } from "../../analytics";
import { Link, useNavigate } from "react-router-dom";
import "./FooterPage.css";

/* ---------- Icons ---------- */

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M3.5 7.5l8.5 6 8.5-6" />
  </svg>
);

const WhatsappIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const CapIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 9L12 4 2 9l10 5 10-5z" />
    <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
    <path d="M22 9v6" />
  </svg>
);

/* ---------- Content ---------- */

/* TODO: fill these 3 before deploying */
const CONTACT_EMAIL = "growth@impactree.ai";
const WHATSAPP_NUMBER = "8807431765";
const ADDRESS = "8th Floor, Eastern Wing, Polyhose Towers, 86, Anna Salai, Guindy, Chennai, Tamil Nadu 600032";

const navLinks = [
  { label: "Small Business", id: "home" },
  { label: "Working Professionals", id: "home" },
  { label: "Students", id: "home" },
];

/* `external: true` opens in a new tab; email opens the mail app instead */
const socialLinks = [
  {
    label: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    Icon: MailIcon,
    external: false,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    Icon: WhatsappIcon,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/upskldai/",
    Icon: InstagramIcon,
    external: true,
  },
  {
    label: "X",
    href: "https://x.com/upskld_ai",
    Icon: XIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/upskldai/home",
    Icon: LinkedinIcon,
    external: true,
  },
];

const legalLinks = [
  { label: "Privacy", to: "/privacypolicy" },
  { label: "Terms", to: "/termsandconditions" },
];

/* Order MUST match navLinks in HeaderPage (0 small business · 1 professionals · 2 students) */
const PROGRAMS = [
  {
    name: "AI for Small Businesses",
  },
  {
    name: "AI for Working Professionals",
  },
  {
    name: "AI for Students",
  },
];

const SHOW_BAR_AFTER = 400; // px scrolled before the enroll bar slides up
const BOOTCAMP_PATH = "/bootcamp"; // Enroll now click pannina inga poganum

const FooterPage = ({ activeIndex = 0 }) => {
  const PROGRAM = PROGRAMS[activeIndex] || PROGRAMS[0];
  const navigate = useNavigate();
  const footerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [barVisible, setBarVisible] = useState(false);

  /* footer content fades up once when it scrolls into view */
  useEffect(() => {
    const node = footerRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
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

  /* enroll bar slides up after the visitor has scrolled a little */
  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      setBarVisible(window.pageYOffset > SHOW_BAR_AFTER);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const header = document.querySelector(".upskld_heade_pg_header");
    const offset = header ? header.offsetHeight : 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset - 10;

    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };

  /* Enroll now -> /bootcamp page, page top la irundhu start aaga */
  const handleEnrollClick = () => {
    navigate(BOOTCAMP_PATH);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const year = new Date().getFullYear();

  return (
    <>
      <footer
        ref={footerRef}
        className={`upskld_footer_pg_wrapper ${inView ? "upskld_footer_pg_in" : ""}`}
      >
        <div className="upskld_footer_pg_container">
          {/* ---------- Top row ---------- */}
          <div className="upskld_footer_pg_top">
            <div
              className="upskld_footer_pg_brand upskld_footer_pg_reveal"
              style={{ "--d": "0ms" }}
            >
              <p className="upskld_footer_pg_logo">UPSKLD</p>
              <p className="upskld_footer_pg_about">
                a brand of Impactree Data Technologies · upskldai.com
              </p>
              {ADDRESS && (
                <address className="upskld_footer_pg_address">{ADDRESS}</address>
              )}
            </div>

            <nav
              className="upskld_footer_pg_navigation upskld_footer_pg_reveal"
              style={{ "--d": "120ms" }}
              aria-label="Footer"
            >
              <ul className="upskld_footer_pg_link_list">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={`#${link.id}`}
                      className="upskld_footer_pg_link"
                      onClick={(e) => handleNavClick(e, link.id)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ul
              className="upskld_footer_pg_socials upskld_footer_pg_reveal"
              style={{ "--d": "240ms" }}
              aria-label="Contact and social media"
            >
              {socialLinks.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="upskld_footer_pg_social_btn"
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={label === "Email" || label === "WhatsApp" ? label : `UPSKLD on ${label}`}
                    title={label}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Divider ---------- */}
          <div className="upskld_footer_pg_divider" aria-hidden="true"></div>

          {/* ---------- Bottom row ---------- */}
          <div className="upskld_footer_pg_bottom">
            <p
              className="upskld_footer_pg_copy upskld_footer_pg_reveal"
              style={{ "--d": "360ms" }}
            >
              © {year} Impactree Data Technologies. All rights reserved.
            </p>

            <ul
              className="upskld_footer_pg_legal upskld_footer_pg_reveal"
              style={{ "--d": "440ms" }}
            >
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="upskld_footer_pg_link upskld_footer_pg_link_small"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      {/* ---------- Enroll bar (fixed to the bottom of the screen) ---------- */}
      <div
        className={`upskld_footer_pg_bar ${barVisible ? "upskld_footer_pg_bar_visible" : ""}`}
        aria-hidden={!barVisible}
      >
        <div className="upskld_footer_pg_bar_inner">
          <span className="upskld_footer_pg_bar_icon">
            <CapIcon />
          </span>

          <div key={activeIndex} className="upskld_footer_pg_bar_text">
            <p className="upskld_footer_pg_bar_title">{PROGRAM.name}</p>
          </div>
    <div className="upskld_footer_pg_bar_actions">
            <button
              type="button"
              className="upskld_footer_pg_bar_enroll"
              tabIndex={barVisible ? 0 : -1}
              onClick={handleEnrollClick}
            >
          Free Bootcamp 
            </button>
          </div>
          <div className="upskld_footer_pg_bar_actions">
            <button
              type="button"
              className="upskld_footer_pg_bar_enroll"
              tabIndex={barVisible ? 0 : -1}
              onClick={() => {
                track("buy_click", {
                  course_id: "AiSection",
                  course_name: PROGRAM.name,
                  cta_location: "sticky_bar",
                });
                handleEnrollClick();
              }}
            >
              Enroll now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterPage;