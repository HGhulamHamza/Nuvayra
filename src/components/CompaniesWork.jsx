import React from "react";
import logo1 from "../assets/logo`.jpeg";
import logo2 from "../assets/logo2.jpeg";
import logo3 from "../assets/logo3.jpeg";
import logo4 from "../assets/logo4.jpeg"
import logo5 from "../assets/logo5.jpeg"
import { motion } from "framer-motion";


export default function CompaniesWork() {
  const logoPool = [logo1, logo2, logo3,logo4,logo5];
  const logos = Array.from({ length: 8 }, (_, i) => logoPool[i % logoPool.length]);

  return (
    <section className="companies-work">
      <h2 className="heading">
        <span className="purple">Nuvayra .</span>{" "}
        <span className="highlight">Has Worked With</span>
      </h2>

      <div className="marquee-container">
        {[0, 1].map((row, idx) => (
          <motion.div
            key={row}
            className="marquee"
            animate={{ x: idx % 2 === 0 ? ["0%", "-50%"] : ["-50%", "0%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            }}
          >
            {logos.map((logo, i) => (
              <div className="logo-wrapper" key={i}>
                <img src={logo} alt={`company ${i}`} />
              </div>
            ))}
            {logos.map((logo, i) => (
              <div className="logo-wrapper" key={`dup-${i}`}>
                <img src={logo} alt={`company ${i}`} />
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      <style>{`
        .companies-work {
          padding: 120px 20px;
          background: var(--bg); /* theme-aware background */
          display: flex;
          flex-direction: column;
          gap: 60px;
          align-items: center;
          overflow: hidden;
          color: var(--text); /* theme-aware text */
        }

        .heading {
          font-size: 48px;
          font-weight: 800;
          text-align: center;
          line-height: 1.2;
        }

        .heading .purple {
          color: #651D69; /* theme purple variable */
        }

        .heading .highlight {
          display: inline-block;
          background: var(--grey); /* theme grey variable */
          padding: 8px 18px;
          border-radius: 8px;
          color: white; /* adaptive text color */
          margin-left: 12px;
        }

        .marquee-container {
          width: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 60px;
          padding-bottom: 20px;
        }

        .marquee {
          display: flex;
          gap: 60px;
          align-items: center;
        }

        .logo-wrapper {
          flex: 0 0 auto;
          width: 160px;
          height: 100px;
          display: flex;
          justify-content: center;
          align-items: center;
          perspective: 1000px;
        }

        .logo-wrapper img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          border-radius: 12px;
          filter: drop-shadow(0 10px 15px rgba(0,0,0,0.15));
          transition: transform 0.5s ease, box-shadow 0.5s ease;
        }

        .logo-wrapper img:hover {
          transform: scale(1.15) rotateY(5deg) rotateX(3deg);
          box-shadow: 0 15px 25px rgba(0,0,0,0.25);
        }

        @media (max-width: 768px) {
          .heading {
            font-size: 36px;
          }
          .logo-wrapper {
            width: 120px;
            height: 80px;
          }
          .marquee {
            gap: 40px;
          }
          .marquee-container {
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
