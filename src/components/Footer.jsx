import React, { useEffect, useState } from "react";
import { FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState("dark");

  // Detect theme from <html data-theme="">
  useEffect(() => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(currentTheme);

    const observer = new MutationObserver(() => {
      const updatedTheme =
        document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(updatedTheme);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <footer className={`footer glass ${theme}`}>
      <div className="footer-top">
        {/* LEFT */}
        <div className="footer-left">
          <h2 className="logo">
            <span className="white">N u v a y r a </span>
            <span className="black-dot">.</span>
          </h2>

          <div className="social-icons">
            <a href="https://www.instagram.com/nuvayratech/" className="social">
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/nuvayraofficial/"
              className="social"
            >
              <FaLinkedin />
            </a>
            <a href="#" className="social">
              <FaTiktok />
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <div className="footer-section">
            <h3>About Us</h3>
            <ul>
              <li><a href="#">Why Us</a></li>
              <li><a href="#">Our Mission</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Projects</h3>
            <ul>
              <li><a href="#">Portfolio</a></li>
              <li><a href="#">Clients Testimonials</a></li>
            </ul>
          </div>

          <button className="contact-btn" onClick={() => navigate("/contact")}>
            Contact
          </button>
        </div>
      </div>

      <hr />
      <p className="copyright">
        © Copyright 2026. All Rights Reserved.
      </p>

      <style>{`
        .footer {
          width: 100%;
          padding: 30px 40px 20px;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        /* ===== GLASS EFFECT ===== */
        .footer.glass {
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-top: 1px solid rgba(255,255,255,0.15);
        }

        /* Dark Theme */
       .footer.dark {
  background: rgba(255, 255, 255, 0.06); /* closer to navbar */
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-top: 1px solid rgba(255,255,255,0.08);
  color:white;
}


        /* Light Theme */
        .footer.light {
          background: rgba(0, 0, 0, 0.05);
          color: #000;
          border-top: 1px solid rgba(0,0,0,0.1);
        }

        .footer-top {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 40px;
        }

        .logo {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .logo .white { color: inherit; }
        .logo .black-dot { color: #651D69; }

        .social-icons {
          display: flex;
          gap: 16px;
        }

        .social {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 18px;
          color: inherit;
          background: rgba(255,255,255,0.12);
          transition: all 0.3s ease;
        }

        .footer.light .social {
          background: rgba(0,0,0,0.08);
        }

        .social:hover {
          color: #651D69;
          transform: translateY(-3px);
        }

        .footer-right {
          display: flex;
          gap: 60px;
          flex-wrap: wrap;
        }

        .footer-section h3 {
          margin-bottom: 12px;
          font-size: 20px;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-section a {
          text-decoration: none;
          color: inherit;
          opacity: 0.8;
        }

        .footer-section a:hover {
          color: #651D69;
          opacity: 1;
        }

        .contact-btn {
          padding: 12px 28px;
          background: #651D69;
          color: #fff;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 600;
          height:50px;
        }

        hr {
          margin: 30px 0 15px;
          border: none;
          border-top: 1px solid rgba(255,255,255,0.2);
        }

        .footer.light hr {
          border-top: 1px solid rgba(0,0,0,0.15);
        }

        .copyright {
          text-align: center;
          font-size: 14px;
          opacity: 0.7;
        }

        @media(max-width: 768px) {
          .footer-top {
            flex-direction: column;
            gap: 30px;
          }
            /* Desktop only */
@media (min-width: 769px) {
  .contact-btn {
    padding: 10px 36px;     /* less height, more width */
    min-width: 140px;       /* professional CTA width */
    font-size: 15px;
    line-height: 1;
  }
}

        }
      `}</style>
    </footer>
  );
}
