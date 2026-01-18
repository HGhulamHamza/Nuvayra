import React from "react";
import { FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa";
import { useNavigate } from "react-router-dom";




export default function Footer() {
  const navigate=useNavigate();

  return (
    <footer className="footer">
      <div className="footer-top">
        {/* LEFT SIDE */}
        <div className="footer-left">
          <h2 className="logo">
            <span className="white">N u v a y r a </span><span className="black-dot"> .</span>
          </h2>
          <div className="social-icons">
            <a href="https://www.instagram.com/nuvayratech/" className="social"><FaInstagram /></a>
            <a href="https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true" className="social"><FaLinkedin /></a>
            <a href="#" className="social"><FaTiktok /></a>
          </div>
        </div>

        {/* RIGHT SIDE */}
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

          {/* CONTACT BUTTON ON RIGHT */}
          <button className="contact-btn"  onClick={() => navigate("/contact")}
          >Contact</button>
        </div>
      </div>

      <hr />
      <p className="copyright">© Copyright 2026. All Rights Reserved.</p>

      <style>{`
        .footer {
          background-color: var(--grey);
          color: var(--text);
          padding: 30px 40px 20px 40px; /* overall height reduced */
          font-family: 'Poppins', sans-serif;
          width: 100%;
          box-sizing: border-box;
        }

        .footer-top {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 40px;
          align-items: flex-start;
        }

        .footer-left {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .logo {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: 3px; /* spacing increased */
        }

        .logo .white {
          color: #fff;
        }

        .logo .black-dot {
          color: #000;
        }

        .social-icons {
          display: flex;
          gap: 16px;
        }

        .social {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.15);
          border-radius: 50%;
          color: #fff;
          font-size: 18px;
          transition: all 0.3s ease;
        }

        .social:hover {
          color: #651D69;
          background: rgba(101,29,105,0.2);
          transform: translateY(-3px);
        }

        .footer-right {
          display: flex;
          gap: 60px;
          align-items: flex-start;
          flex-wrap: wrap;
        }

        .footer-section h3 {
          font-size: 20px;
          margin-bottom: 12px;
          font-weight: 600;
          color: #fff; /* heading color white */
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-section ul li a {
          color: #fff;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-section ul li a:hover {
          color: #651D69;
        }

        .contact-btn {
          margin-top: 10px;
          align-self: flex-end; /* right side */
          padding: 12px 28px;
          background-color: #651D69;
          color: #fff;
          border: none;
          border-radius: 12px; /* rounded corners */
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .contact-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 15px rgba(101,29,105,0.35);
        }

        hr {
          margin: 30px 0 15px;
          border: none;
          border-top: 1px solid rgba(255,255,255,0.2);
        }

        .copyright {
          text-align: center;
          color: rgba(255,255,255,0.7);
          font-size: 14px;
        }
          .footer {
  width: 100%;
  max-width: 100%;
  padding: 25px 40px; /* reduce height */
  background-color: var(--grey);
  overflow: hidden; /* prevent footer overflow */
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20px; /* smaller gap to reduce total width */
}

.footer-left, .footer-right {
  max-width: 100%;
}

.contact-btn {
  align-self: flex-end; /* right side */
  border-radius: 12px;
  background-color: #651D69;
}

        @media(max-width: 768px) {
          .footer-top {
            flex-direction: column;
            gap: 30px;
          }

          .footer-right {
            flex-direction: column;
            gap: 20px;
          }

          .contact-btn {
            align-self: flex-start; /* left aligned on mobile */
          }
        }
      `}</style>
    </footer>
  );
}
