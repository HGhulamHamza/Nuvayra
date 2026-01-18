import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FiShield,
  FiCpu,
  FiLayers,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";
import ElectricBorder from "../components/ElectricBorder";
import bgImage from "../assets/Sbg.png";
import Footer from "../components/Footer"
import { useNavigate } from "react-router-dom";


export default function About() {
  const [projects, setProjects] = useState(0);
  const [technologies, setTechnologies] = useState(0);
  const [modernStack, setModernStack] = useState(0);
  const [showVision, setShowVision] = useState(false);

  useEffect(() => {
    const i1 = setInterval(() => setProjects((p) => (p < 50 ? p + 1 : 50)), 40);
    const i2 = setInterval(() => setTechnologies((t) => (t < 5 ? t + 1 : 5)), 400);
    const i3 = setInterval(() => setModernStack((m) => (m < 100 ? m + 1 : 100)), 20);

    return () => {
      clearInterval(i1);
      clearInterval(i2);
      clearInterval(i3);
    };
  }, []);

  const navigate = useNavigate();


  const cards = [
    {
      title: "Crafted for Startups",
      text: "Premium quality solutions tailored for fast-growing startups.",
      icon: <FiShield />,
    },
    {
      title: "SaaS & Business Sites",
      text: "Optimized for SaaS and business applications with security in mind.",
      icon: <FiCpu />,
    },
    {
      title: "Expert Guidance",
      text: "Rich documentation, lifetime support, and best practices.",
      icon: <FiLayers />,
    },
  ];
    const [theme, setTheme] = useState("light"); // or "dark"

  return (
    <section className="about">
      {/* ================= FLOATING SHAPES ================= */}
      <span className="circle c1"></span>
      <span className="circle c2"></span>
      <span className="circle c3"></span>
      <span className="circle c4"></span>
      <span className="circle c5"></span>

      {/* ================= HEADING ================= */}
      <h2 className="heading">
        About{" "}
        <motion.span
          className="nuvayra"
          initial={{ y: -140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          Nuvayra .
        </motion.span>
      </h2>

      <p className="intro">
        At Nuvayra Tech, we don’t just build digital solutions—we craft experiences.
        As a premier strategic digital agency, we deliver high-performance platforms
        that elevate businesses, inspire trust, and create lasting value in the digital world.
      </p>

      {/* ================= STATS ================= */}
      <div className="stats">
        <div>
          <h3 className="stat-number">{projects}+</h3>
          <p>Projects Delivered</p>
        </div>
        <div>
          <h3 className="stat-number">{technologies}+</h3>
          <p>Core Technologies Used</p>
        </div>
        <div>
          <h3 className="stat-number">{modernStack}%</h3>
          <p>Modern Stack</p>
        </div>
      </div>

      {/* ================= CARDS ================= */}
      <div className="cards">
        {cards.map((card, i) => (
       <ElectricBorder
  key={i}
  color="#651D69"
  speed={1}
  chaos={0.4}
  borderRadius={16}
>
  <div className="card-wrapper">
    <div className="card">
      <div className="icon">{card.icon}</div>
      <h4>{card.title}</h4>
      <p>{card.text}</p>
    </div>
  </div>
</ElectricBorder>

        ))}
      </div>
{/* ================= MISSION & VISION (NEW DESIGN) ================= */}
<div className="mv-grid">
  {[
    {
      title: "Our Mission",
      text: "To transform ideas into impactful digital realities through innovative technology, seamless design, and measurable results, empowering businesses to thrive in the modern digital landscape.",
    },
    {
      title: "Our Vision",
      text: "To be the most trusted partner for businesses worldwide, combining technical excellence and creative brilliance to shape the future of digital experiences.",
    },
  ].map((item, i) => (
    <motion.div
      key={i}
      className="mv-square"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: i * 0.2 }}
      viewport={{ once: true }}
    >
      <span className="mv-tag">{item.title}</span>
      <p>{item.text}</p>
    </motion.div>
  ))}
</div>

      {/* ================= WAVE DIVIDER ================= */}
{/* <div className="wave-divider">
  <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
    <path
      d="M0,40 C360,120 1080,0 1440,80 L1440,120 L0,120 Z"
      className="wave-path"
    ></path>
  </svg>
</div> */}

           {/* ================= WHY US ================= */}
<section className="whyus">
  <div className="whyus-inner">
    {/* LEFT : Heading */}
    <motion.h2
      className="whyus-heading"
      initial={{ x: -80, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      Why{" "}
      <span className="nuvayra">
        Nuvayra . ?
      </span>
    </motion.h2>

    {/* RIGHT : Text */}
    <motion.p
      className="whyus-text"
      initial={{ x: 80, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.2 }}
      viewport={{ once: true }}
    >
      Because we merge technical mastery with creative brilliance and uphold
      unwavering professional integrity. We empower brands to rise above the
      ordinary, fortify their digital presence, and command attention in today’s
      ever-evolving digital landscape.
    </motion.p>
  </div>
</section>
<section  className={`services-cta ${theme === "light" ? "light-theme" : ""}`}>
  <div className="cta-content">
    <h2>Ready to transform your business?</h2>
    <p>Let's discuss how our services can help you achieve your goals.</p>
   <button
  className="cta-btn"
  onClick={() => navigate("/contact")}
>
  Get in Touch
</button>

  </div>
  <span className="cta-circle cta-c1"></span>
  <span className="cta-circle cta-c2"></span>
</section>



      {/* ================= STYLES ================= */}
      <style>{`
        .about {
          margin-top:-120px;
          min-height: 100vh;
          padding: 100px 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
          font-family: Poppins, sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* BACKGROUND IMAGE */
        .about::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url(${bgImage}) center/cover no-repeat;
          opacity: 0.25;
          z-index: -1;
        }

        /* FLOATING SHAPES */
        .circle {
          position: absolute;
          border-radius: 50%;
          animation: float 10s ease-in-out infinite;
          z-index: 0;
        }

        .c1, .c2 { background: rgba(101,29,105,0.25); }
        .c3, .c4, .c5 { border: 2px solid #651D69; background: transparent; }

        .c1 { width: 80px; height: 80px; top: 5%; left: 10%; animation-duration: 12s; }
        .c2 { width: 60px; height: 60px; top: 20%; right: 15%; animation-duration: 8s; }
        .c3 { width: 50px; height: 50px; top: 50%; left: 5%; animation-duration: 10s; }
        .c4 { width: 70px; height: 70px; top: 10%; right: 5%; animation-duration: 14s; }
        .c5 { width: 40px; height: 40px; top: 35%; left: 50%; animation-duration: 11s; }

        @keyframes float {
          0% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-20px) translateX(15px) rotate(180deg); }
          100% { transform: translateY(0) translateX(0) rotate(360deg); }
        }

        .heading { font-size: 48px; font-weight: 700; text-align: center; }
        .nuvayra { display: inline-block; background: #651D69; padding: 6px 14px; border-radius: 8px; color: #fff; box-shadow: 0 12px 35px rgba(101,29,105,0.45); }
        .intro { max-width: 720px; text-align: center; line-height: 1.8; }
        .stats { display: flex; gap: 50px; flex-wrap: wrap; justify-content: center; }
        .stat-number { font-size: 36px; color: #651D69; text-align: center; }
.cards {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: stretch; /* KEY FIX */
}

.card {
  padding: 30px;
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  gap: 16px;

  background: transparent;
  border: none;
  outline: none;
  box-shadow: none;
}
.card-wrapper {
  height: 100%;
  display: flex;
}



        .icon { font-size: 42px; color: #651D69; transition: transform 0.8s ease; width: fit-content; }
        .card:hover .icon { transform: rotate(360deg); }

        // .mv-section { margin-top: 90px; width: 100%; display: flex; flex-direction: column; align-items: center; }
        // .mv-heading { font-size: 44px; font-weight: 700; margin-bottom: 50px; background: linear-gradient(90deg,#ffffff,#c9a3ff,#651D69,#c9a3ff,#ffffff); background-size: 300% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: glowMove 4s ease-in-out infinite, glowStatic 2s linear infinite alternate; }
        // @keyframes glowMove { 0% { background-position:0% center; } 50% { background-position:100% center; } 100% { background-position:0% center; } }
        // @keyframes glowStatic { 0% { filter: drop-shadow(0 0 4px #fff); } 50% { filter: drop-shadow(0 0 6px #651D69); } 100% { filter: drop-shadow(0 0 4px #fff); } }

        // .mv-rect { width: 700px; padding: 36px 42px; border-radius: 18px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.15); backdrop-filter: blur(12px); box-shadow: 0 8px 32px rgba(101,29,105,0.25); display: flex; justify-content: space-between; align-items: center; overflow: hidden; position: relative; }
        // body.dark-theme .mv-rect { background: rgba(30,10,40,0.25); border: 1px solid rgba(180,90,220,0.4); box-shadow:0 8px 32px rgba(180,90,220,0.35); }
        // .mv-title { display: inline-block; background: #6b7280; padding: 6px 14px; border-radius: 8px; color: white; margin-bottom: 14px; }
        // .mv-toggle { background: none; border: none; font-size: 34px; color: #651D69; cursor: pointer; }
        /* ================= MISSION & VISION GRID ================= */
.mv-grid {
  margin-top: 100px;
  width: 80%;
  height:70%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
}

/* Square Card */
.mv-square {
  aspect-ratio: 1 / 1; /* PERFECT SQUARE */
  padding: 40px;
  border-radius: 20px;
 
  position: relative;

  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(101, 29, 105, 0.3);
  box-shadow: 0 12px 40px rgba(101, 29, 105, 0.25);

  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
}

/* Heading Tag */
.mv-tag {
  position: absolute;
  top: -18px;
  left: 30px;
  background: #651D69;
  color: #fff;
  padding: 8px 18px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 15px;
  box-shadow: 0 8px 20px rgba(101, 29, 105, 0.45);
}

/* Text */
.mv-square p {
  font-size: 17px;
  line-height: 1.8;
}

/* DARK MODE */
body.dark-theme .mv-square {
  background: rgba(30, 10, 40, 0.35);
  border: 1px solid rgba(180, 90, 220, 0.45);
  box-shadow: 0 12px 40px rgba(180, 90, 220, 0.35);
}

/* Responsive */
@media (max-width: 900px) {
  .mv-grid {
    grid-template-columns: 1fr;
    gap: 70px; /* MORE SPACE BETWEEN CARDS */
    width: 100%;
  }
}


  .mv-square {
    aspect-ratio: auto;
    min-height: 320px;
   
    max-widh:100%;
  }
  
}

         
         /* ================= WHY US ================= */
         ,whyus{
         margin-top:30px;
         }
.about .whyus {
  margin-top:-50px;
  width: 100%;
  min-height: 30vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 40px;
}

/* Layout */
.about .whyus-inner {
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  align-items: center;
  gap: 80px;
}

/* Heading */
.about .whyus-heading {
  font-size: 56px;
  font-weight: 700;
  line-height: 1.1;
  color: inherit; /* IMPORTANT */
}

/* Text */
.about .whyus-text {
  font-size: 18px;
  line-height: 1.9;
  color: inherit; /* IMPORTANT */
}

/* DARK THEME */
[data-theme="dark"] .about .whyus-heading,
[data-theme="dark"] .about .whyus-text {
  color: #ffffff;
}

/* LIGHT THEME */
[data-theme="light"] .about .whyus-heading,
[data-theme="light"] .about .whyus-text {
  color: #000000;
}

/* Responsive */
@media (max-width: 900px) {
  .about .whyus-inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }

  .about .whyus-heading {
    font-size: 44px;
  }
}

/* ================= WAVE DIVIDER ================= */
.wave-divider {
  width: 150%;
  overflow: hidden;
  line-height: 0;
}

.wave-divider svg {
  display: block;
  width: 100%;
  height: 80px;
}

.wave-path {
  fill: rgba(204, 71, 211, 0.4); /* default purple shade for light mode */
  animation: waveAnim 6s ease-in-out infinite;
}

/* Dark mode wave color */
body.dark-theme .wave-path {
  fill:  rgba(904, 700, 181, 0.4);
}
          /* ================= CTA SECTION ================= */
.services-cta {
  position: relative;
  width: 100%;
  padding: 80px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: rgba(182, 53, 189, 0.12); /* semi-transparent purple */
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-radius: 24px;
  border: 3px solid rgba(165, 63, 170, 0.3);
  box-shadow: 0 12px 36px rgba(164, 76, 169, 0.5);
  overflow: hidden;

  /* Default text color for dark theme */
  color: white; /* this makes all text white in dark theme */
}

/* Light theme overrides */
.services-cta.light-theme {
  color: #000; /* text black in light theme */
}

/* CTA content */
.services-cta .cta-content {
  max-width: 800px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  color:white;
}

.services-cta .cta-content.light-theme {
  max-width: 800px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  color:black;
}
/* Headings and paragraphs inside CTA inherit text color */
.services-cta h2,
.services-cta p {
  color: inherit; /* inherit from .services-cta */
}

.services-cta h2 {
  font-size: 42px;
  font-weight: 700;
}

.services-cta p {
  font-size: 18px;
  line-height: 1.6;
}

/* BUTTON */
.services-cta .cta-btn {
  padding: 12px 30px;
  background-color: #912497ff; /* theme purple */
  color: #fff; /* button text always white */
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
}
  

.services-cta .cta-btn:hover {
  background-color: #651D69;
}

/* FLOATING CIRCLES */
.cta-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(101,29,105,0.25);
  z-index: 1;
  animation: floatSoft 10s ease-in-out infinite;
}

.cta-c1 {
  width: 120px;
  height: 120px;
  top: 10%;
  left: 10%;
}

.cta-c2 {
  width: 80px;
  height: 80px;
  bottom: 15%;
  right: 10%;
}

/* Wave animation */
@keyframes waveAnim {
  0% {
    d: path("M0,40 C360,120 1080,0 1440,80 L1440,120 L0,120 Z");
  }
  50% {
    d: path("M0,60 C360,0 1080,120 1440,40 L1440,120 L0,120 Z");
  }
  100% {
    d: path("M0,40 C360,120 1080,0 1440,80 L1440,120 L0,120 Z");
  }
}

/* Responsive */
@media (max-width: 768px) {
  .wave-divider svg {
    height: 60px;
  }
}



/* Responsive */
@media (max-width: 900px) {
  .about .whyus-inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }

  .about .whyus-heading {
    font-size: 44px;
  }
}



        @media (max-width: 768px) { .mv-rect { width: 100%; flex-direction: column; gap: 20px; text-align: center; } }
      `}</style>
      
    </section>
   
   
  );
    
}

