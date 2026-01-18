import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import RotatingText from "../components/RotatingText";

import banner from "../assets/baner.png"; // ✅ banner image
import About from "./About";
import Services from "./Services";
import Team from "./Team";
import CompaniesWork from "../components/CompaniesWork";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";




export default function Home() {
  // const cubeRef = useRef(null);
const navigate = useNavigate();
  // useEffect(() => {
  //   gsap.to(cubeRef.current, {
  //     rotateY: 360,
  //     rotateX: 360,
  //     repeat: -1,
  //     duration: 18,
  //     ease: "linear",
  //   });
  // }, []);

  return (
    <>
      <section className="home">
        {/* FLOATING CIRCLES */}
        <span className="circle-shape c1"></span>
        <span className="circle-shape c2"></span>
        <span className="circle-shape c3"></span>
        <span className="circle-shape c4"></span>
        <span className="circle-shape c5"></span>

        <div className="left">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            Building Digital <br />
            Products with{" "}
            <RotatingText
              texts={[
                "Web Apps",
                "AI Solutions",
                "SaaS Platforms",
                "Mobile Apps",
              ]}
              mainClassName="rotate-text"
              rotationInterval={3000}
            />
          </motion.h1>

          <p>
            We design and develop scalable, secure and high-performance software
            solutions tailored for modern businesses.
          </p>

          <div className="buttons">
           <button
  className="primary"
  onClick={() => {
    window.location.href = "tel:+923347623344";
  }}
>
  Get a Free Consultation
</button>
<button
  className="secondary"
  onClick={() => navigate("/projects")}
>
  View Projects
</button>

          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="right">
          <motion.img
            src={banner}
            alt="Banner"
            className="banner-img"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            whileHover={{ scale: 1.05, rotate: 1 }}
          />

          {/*
          =====================
          CUBE (COMMENTED)
          =====================
          <div className="cube-container">
            <div className="cube" ref={cubeRef}>
              <div className="face front" />
              <div className="face back" />
              <div className="face left" />
              <div className="face right" />
              <div className="face top" />
              <div className="face bottom" />
            </div>
          </div>
          */}
        </div>
      </section>

      <style>{`
        .home {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          padding: 80px;
          gap: 40px;
          position: relative;
          overflow: hidden;
          background: var(--bg);
          color: var(--text);
        }

        /* FLOATING CIRCLES */
        .circle-shape {
          position: absolute;
          border-radius: 50%;
          animation: floatSoft 10s ease-in-out infinite;
          z-index: 0;
        }

        .c1, .c2 {
          background: rgba(101, 29, 105, 0.25);
        }

        .c3, .c4, .c5 {
          background: transparent;
          border: 2px solid #651D69;
        }

        .c1 { width: 90px; height: 90px; top: 6%; left: 6%; }
        .c2 { width: 70px; height: 70px; top: 6%; right: 10%; }
        .c3 { width: 55px; height: 55px; top: 42%; left: 5%; }
        .c4 { width: 65px; height: 65px; top: 12%; right: 5%; }
        .c5 { width: 40px; height: 40px; top: 30%; left: 50%; }

        @keyframes floatSoft {
          0% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
          100% { transform: translateY(0); }
        }

        .left {
          position: relative;
          z-index: 1;
        }

        .left h1 {
          font-size: 48px;
          line-height: 1.2;
          font-weight: 600;
        }

        .left p {
          margin-top: 20px;
          color: var(--grey);
          max-width: 520px;
        }

        .buttons {
          margin-top: 30px;
          display: flex;
          gap: 16px;
        }

        button {
          padding: 16px 32px;
          border-radius: 14px;
          font-size: 16px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #651D69;
          color: #fff;
          border: none;
          box-shadow: 0 6px 14px rgba(101,29,105,0.35);
        }

        .primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 22px rgba(101,29,105,0.45);
        }

     .secondary {
  background: transparent;
  border: 1px solid #6B7280;
  color: var(--text); /* 👈 instead of white */
}


        .secondary:hover {
          background: #6B7280;
          color: #fff;
        }

        .right {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        /* BANNER IMAGE */
        .banner-img {
          width: 100%;
          max-width: 450px;
          animation: floatSoft 6s ease-in-out infinite;
          // filter: drop-shadow(0 30px 40px rgba(0,0,0,0.35));
          cursor: pointer;
          margin-top:-260px;
         max-height:1600px;
         border-radius:70px;
        }


        /* =====================
           CUBE CSS (COMMENTED)
        =====================
        .cube-container {
          width: 220px;
          height: 220px;
          perspective: 800px;
        }

        .cube {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
        }

        .cube .face {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 4px solid #651D69;
          background: transparent;
        }
        */

        @media (max-width: 900px) {
          .home {
            grid-template-columns: 1fr;
            padding: 40px 20px;
          }

          .left h1 {
            font-size: 36px;
          }

          .right {
            margin-top: 40px;
          }

          .c3, .c4, .c5 {
            display: none;
          }
        }
      `}</style>
      <About />
      {/* <Services />
      <Team /> */}
      <CompaniesWork/>
      <Footer/>
     
    </>
  );
}
