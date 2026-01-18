import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import ServicesCTA from "../components/CTA";
import bgImage from "../assets/Sbg.png";
import project1Img from "../assets/Pr1.png";
import project2Img from "../assets/Pr2.png";
import project3Img from "../assets/Pr3.png";
import project4Img from "../assets/Pr4.png";
import project6Img from "../assets/Pr6.png";
import project7Img from "../assets/Pr7.png";
import project8Img from "../assets/Pr8.png";
import project9Img from "../assets/Pr9.png";
import project10Img from "../assets/Pr10.png";
import project11Img from "../assets/Pr11.png";
import project12Img from "../assets/Pr12.png";
import project13Img from "../assets/Pr13.png";
import projectM1Img from "../assets/Prm1.png";
import projectM2Img from "../assets/Prm2.png";
import projectM3Img from "../assets/Prm3.png";
import projectM4Img from "../assets/Prm4.png";

const DATA = {
  shopify: [
    { title: "JSHealth Vitamins", desc: "A high-converting Shopify store crafted for a global wellness brand, focusing on clean design, product storytelling, and a seamless customer journey across all devices.", link: "https://jshealthvitamins.com/", image: project1Img },
    { title: "True Sea Moss", desc: "A modern Shopify e-commerce experience for a plant-based wellness brand, designed to build trust, highlight benefits, and ensure smooth product navigation.", link: "https://trueseamoss.com/", image: project2Img },
    { title: "Fancy Beds", desc: "A premium Shopify furniture store presenting luxury beds and bedroom solutions through elegant layouts and optimized product-focused presentation.", link: "https://fancybeds.co.uk/", image: project3Img },
    { title: "Teeto Buddy", desc: "A playful yet conversion-focused Shopify website for a kids accessories brand, centered around an interactive smart drawing robot experience.", link: "https://teetobuddy.com/", image: project4Img },
    { title: "Leshpesh", desc: "A sleek product-focused Shopify website built for a beauty brand, highlighting functionality, usability, and modern aesthetics for a 2-in-1 makeup tool.", link: "https://leshpesh.com/", image: project1Img },
    { title: "Ochaia", desc: "A clean and minimal Shopify store created for a matcha tea brand, emphasizing product purity, brand storytelling, and a calm, premium user experience.", link: "https://ochaia.co.uk/", image: project6Img },
    { title: "C&JJ Beauty", desc: "A visually engaging Shopify beauty store designed with structured collections and an intuitive shopping experience for skincare and cosmetic products.", link: "https://cjjbeauty.com/", image: project7Img },
    { title: "Rooted World", desc: "A Shopify e-commerce platform designed for a nature-inspired brand, promoting organic and sustainable products through a warm and trustworthy design.", link: "https://www.rootedworld.pk/", image: project8Img },
    { title: "Ghotki Pera", desc: "A culturally inspired Shopify store developed for a traditional mithai brand, bringing the authentic taste of Ghotki’s famous pera to a modern digital platform.", link: "https://ghotkipera.com/", image: project9Img },
    { title: "Herbs by Dr. Shafiq", desc: "A Shopify wellness store designed for herbal remedies, blending traditional health concepts with a clean and professional e-commerce layout.", link: "https://herbsbydrshafiq.com/", image: project10Img },
    { title: "Voltrax", desc: "A performance-driven Shopify store built for a tech brand, featuring electronic accessories with clear navigation and optimized product structure.", link: "https://voltrax.pk/", image: project11Img },
    { title: "TechZone Collection", desc: "A modern Shopify store showcasing tech gadgets and accessories with a clean design and conversion-optimized shopping flow.", link: "https://techzonecollection.com/", image: project12Img },
    { title: "ClickMart PK", desc: "A scalable Shopify marketplace developed to manage multiple product categories with a smooth user journey and professional storefront design.", link: "https://clickmart.pk/", image: project13Img },
  ],
  mern: [
    { title: "Explore Pakistan Adventure", desc: "A frontend-focused touring website designed to showcase travel experiences, destinations, and packages with smooth navigation and engaging visuals.", link: "https://www.explorepakistanadventure.com/", image: projectM1Img },
    { title: "BabyzHub Store", desc: "A full-stack MERN-based e-commerce platform built for a Daraz store brand, optimized for product browsing, scalability, and smooth user flow.", link: "https://www.babyzhub.com", image: projectM2Img },
    { title: "Sumptuous Modesty", desc: "A modern MERN-powered e-commerce store developed for an abaya brand, focused on clean UI, elegant layouts, and reliable shopping experience.", link: "https://www.sumptuousmodesty.com/", image: projectM3Img },
    { title: "Simple Blogging Platform", desc: "A MERN stack blogging application featuring an admin panel and dashboard, enabling content management, publishing control, and scalable architecture.", link: "https://simple-blogging-site-ujjc.vercel.app/", image: projectM4Img },
  ],
  graphics: [],
  marketing: [],
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState("shopify");
  const [index, setIndex] = useState(0);
  const projects = DATA[activeTab];

  return (
    <section className="projects" id="prj">
      <h2 className="heading">
        Our{" "}
        <motion.span
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="nuvayra"
        >
          Projects
        </motion.span>
      </h2>

      <p className="intro">
        A curated selection of digital solutions we’ve crafted across industries, combining strategy, design, and technology to deliver measurable impact.
      </p>

      <div className="tabs">
        {["shopify", "mern", "graphics", "marketing"].map((tab) => (
          <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => { setActiveTab(tab); setIndex(0); }}>
            {tab === "mern" ? "MERN Stack" : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

     <div className="project-area">
  {projects.length === 0 ? (
    <p className="empty">Projects coming soon.</p>
  ) : (
    <div className="slider">
      <button className="arrow" onClick={() => setIndex((i) => (i + 1) % projects.length)}>
        <FiArrowRight />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="project-card"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="image"
            style={{ backgroundImage: `url(${projects[index].image})` }}
          />
          <div className="content">
            <h3>{projects[index].title}</h3>
            <p>{projects[index].desc}</p>
            <a href={projects[index].link} target="_blank" rel="noreferrer">
              View Live <FiExternalLink />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )}
</div>
  <ServicesCTA theme="dark" />      
      

      <style>{`
        .image {
          min-height: 280px;
          background-size: cover;
          background-position: center;
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .project-card {
            padding: 22px;
          }
          .image {
            min-height: 240px;
          }
        }
            
        .projects {
          padding: 120px 40px;
          text-align: center;
          position: relative;
        }

        .projects::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url(${bgImage}) center/cover no-repeat;
          opacity: 0.25;
          z-index: -1;
        }

        .heading {
          font-size: 48px;
          font-weight: 700;
        }

        .nuvayra {
          background: #651D69;
          color: #fff;
          padding: 6px 14px;
          border-radius: 8px;
        }

        .intro {
          max-width: 720px;
          margin: 20px auto 50px;
          line-height: 1.8;
        }

        .tabs {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 60px;
        }

        .tabs button {
          padding: 10px 22px;
          border-radius: 999px;
          border: 1px solid rgba(101,29,105,0.4);
          background: transparent;
          cursor: pointer;
          font-weight: 500;
        }

        .tabs button.active {
          background: #651D69;
          color: #fff;
        }

        .project-area {
          display: flex;
          justify-content: center;
        }

        .slider {
          position: relative;
          width: 900px;
          max-width: 100%;
        }

        .arrow {
          position: absolute;
          top: -28px;
          right: 0;
          background: #651D69;
          border: none;
          color: #fff;
          padding: 12px;
          border-radius: 50%;
          cursor: pointer;
          z-index: 2;
        }

        .project-card {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 30px;
          padding: 30px;
          border-radius: 20px;
          background: rgba(255,255,255,0.18);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(101,29,105,0.3);
          box-shadow: 0 12px 40px rgba(101,29,105,0.25);
        }

        .image {
          border-radius: 10px;
          background-size: cover;
          background-position: center;
          min-height: 250px;
          mid-width:200px;
        }

        .content {
          text-align: left;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
        }

        .content h3 {
          font-size: 26px;
        }

        .content a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #651D69;
          font-weight: 600;
          margin-top: 10px;
        }

        .empty {
          font-size: 18px;
          opacity: 0.7;
        }
          /* =========================
   DARK THEME TABS FIX
========================= */

/* Supports: body.dark, html.dark, .dark-theme, data-theme="dark" */
body.dark .tabs button,
html.dark .tabs button,
.dark-theme .tabs button,
[data-theme="dark"] .tabs button {
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: transparent;
}

/* Selected tab in dark theme */
body.dark .tabs button.active,
html.dark .tabs button.active,
.dark-theme .tabs button.active,
[data-theme="dark"] .tabs button.active {
  background: #651D69;
  color: #ffffff;
  border-color: #651D69;
}

/* Hover (dark theme only) */
body.dark .tabs button:not(.active):hover,
html.dark .tabs button:not(.active):hover,
.dark-theme .tabs button:not(.active):hover,
[data-theme="dark"] .tabs button:not(.active):hover {
  border-color: rgba(255, 255, 255, 0.75);
}


        @media (max-width: 768px) {
          .project-card {
            grid-template-columns: 1fr;
          }

          .arrow {
            top: -20px;
          }
        }
      
      `}</style>
    </section>
  );
}
