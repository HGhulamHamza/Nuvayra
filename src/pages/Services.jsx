import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiSmartphone, FiCpu, FiBarChart2, FiPenTool, FiShield, FiZap, FiTrendingUp, FiGlobe, FiDatabase, FiStar, FiHexagon } from "react-icons/fi";
import ElectricBorder from "../components/ElectricBorder";
import bgImage from "../assets/Sbg.jpg";
import { AiFillStar } from "react-icons/ai";


export default function Services() {
  const [showFeatured, setShowFeatured] = useState(true);

  const services = [
    {
      title: "Custom Web Development",
      desc: "Responsive and scalable websites built with modern frameworks to deliver smooth performance and great user experience.",
      icon: <FiGlobe />
    },
    {
      title: "E-commerce Development (Shopify & Woocommerce)",
      desc: "Build robust e-commerce platforms optimized for sales and customer engagement.",
      icon: <FiTrendingUp />
    },
    {
      title: "Mobile App Development",
      desc: "Custom mobile applications for iOS and Android, designed for speed and reliability.",
      icon: <FiSmartphone />
    },
    {
      title: "Digital Marketing",
      desc: "Comprehensive online marketing including SEO, social media, and paid campaigns.",
      icon: <FiBarChart2 />
    },
    {
      title: "SEO Services",
      desc: "Optimize your online presence and increase visibility with expert SEO strategies.",
      icon: <FiZap />
    },
    {
      title: "Email Marketing",
      desc: "Targeted campaigns to grow engagement and boost conversions.",
      icon: <FiPenTool />
    },
    {
      title: "Enterprise Software Solutions",
      desc: "Tailored software built to solve unique business challenges, ensuring efficiency and innovation.",
      icon: <FiCpu />
    },
    {
      title: "UI/UX Design & Optimization",
      desc: "Creative and intuitive interfaces that improve user experience and retention.",
      icon: <FiPenTool />
    },
    {
      title: "Cloud-based Solutions & Data Analytics/AI",
      desc: "Modernize your business processes with cloud solutions and data-driven AI services.",
      icon: <FiDatabase />
    }
  ];
  const [index, setIndex] = useState(0);

const testimonials = [
  {
    name: "Explore Pakistan Adventure 🌍",
    date: "",
    review:
      "Big thanks to Arisha and the Nuvayra team for creating our responsive website just the way we wanted — and within budget! Loved the smooth process and the final result. Highly recommended! ❤️",
  },
  {
    name: "Muhammad Shariq",
    date: "October 28, 2025",
    review:
      "I recently got my Shopify store designed by this company, and I’m really happy with their service. The team was very professional, their customer support was excellent, and the pricing was fair and affordable.",
  },
  {
    name: "TrendZone",
    date: "October 15, 2025",
    review:
      "Great experience — fast, professional, and very helpful team. Highly recommend this agency.",
  },
  {
    name: "Limeshine",
    date: "October 15, 2025",
    review:
      "Very helpful and responsive. Loved the final Shopify setup!",
  },
  {
    name: "Sehrish Fatima",
    date: "October 15, 2025",
    review:
      "Amazing team! They built my Shopify store perfectly and on time.",
  },
  {
  name: "Umar Farooq Alam",
  date: "October 12, 2025",
  review:
    "Nuvayra did an excellent job creating a clean and professional Shopify store for RootedWorld. The design was modern, user-friendly, and delivered on time. Highly satisfied with their work."
},
{
  name: "Dr Shafiq",
  date: "October 18, 2025",
  review:
    "The Nuvayra team built a smooth and well-structured Shopify store for Herbs by Dr Shafiq. Their communication and attention to detail were impressive throughout the project."
},
{
  name: "Shafiq Ahmad",
  date: "October 22, 2025",
  review:
    "Great experience working with Nuvayra. They successfully developed a Shopify store for Poshè that looks premium and performs well. Would definitely recommend their services."
}

];


  const featured = {
    title: "Business Development",
    desc: `At Nuvayra, we turn ideas into fully built businesses. Clients share their vision, and we take care of everything — from planning and branding to websites, apps, and growth systems.
Our role is to simplify the journey so clients can focus on their vision while we build, launch, and support a strong, scalable business.
This approach is led by our CEO, Arisha Mazhar, who brings over 7 years of hands-on experience in business development across both online and physical markets, ensuring every project is built with practical insight and long-term growth in mind.`,
    icon: <FiTrendingUp />
  };
  const [theme, setTheme] = useState("light"); // or "dark"


  return (
    <section className="services">
      {/* FLOATING SHAPES */}
      <span className="circle c1"></span>
      <span className="circle c2"></span>
      <span className="circle c3"></span>
      <span className="circle c4"></span>
      <span className="circle c5"></span>
      <span className="hex h1"></span>
      <span className="hex h2"></span>
      <span className="hex h3"></span>

      {/* HEADING */}
      <h2 className="heading">
        Our <motion.span
          className="services-highlight"
          initial={{ y: -140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          Services
        </motion.span>
      </h2>

      <p className="intro">
        We provide a wide range of services to help your business thrive in the digital landscape. From development to marketing, we combine expertise and creativity to deliver exceptional results.
      </p>

      {/* ================= SERVICE CARDS ================= */}
      <div className="cards">
        {services.map((service, i) => (
          <ElectricBorder key={i} color="#651D69" speed={1} chaos={0.3} borderRadius={16}>
            <motion.div
              className="card"
              whileHover={{ scale: 1.05, y: -4 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <div className="icon">{service.icon}</div>
              <h4>{service.title}</h4>
              <p>{service.desc}</p>
            </motion.div>
          </ElectricBorder>
        ))}
      </div>

      {/* ================= FEATURED BUSINESS DEVELOPMENT ================= */}
      <AnimatePresence mode="wait">
        {showFeatured && (
          <ElectricBorder color="#FF7F00" speed={1} chaos={0.4} borderRadius={20}>
            <motion.div
              key="business-dev"
              className="featured-card"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            >
              <div className="badge">
                <span className="hot-icon">⭐</span> 🔥 Our Core Power
              </div>

              <div className="featured-left">
                <div className="icon">{featured.icon}</div>
                <h3>{featured.title}</h3>
              </div>
              <div className="featured-right">
                {featured.desc.split("\n").map((line, idx) => (
                  <p key={idx}>{line.trim()}</p>
                ))}
              </div>
            </motion.div>
          </ElectricBorder>
        )}
      </AnimatePresence>
{/* ================= CTA SECTION ================= */}
{/* <section  className={`services-cta ${theme === "light" ? "light-theme" : ""}`}>
  <div className="cta-content">
    <h2>Ready to transform your business?</h2>
    <p>Let's discuss how our services can help you achieve your goals.</p>
    <button className="cta-btn">Get in Touch</button>
  </div>
  <span className="cta-circle cta-c1"></span>
  <span className="cta-circle cta-c2"></span>
</section> */}
{/* ================= TESTIMONIALS SECTION ================= */}
<section className="testimonials" id="testimonials">
  <h2 className="heading">
    Client{" "}
    <motion.span
      className="services-highlight"
      initial={{ y: -140, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      viewport={{ once: true }}
    >
      Reviews
    </motion.span>
  </h2>

  <p className="intro">
    Real words from real clients who trusted Nuvayra to build and grow their
    digital presence.
  </p>

  <div className="testimonial-wrapper">
    <button className="nav-btn" onClick={() => setIndex((p) => (p === 0 ? testimonials.length - 1 : p - 1))}>
      ‹
    </button>

    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        className="testimonial-card"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -80 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
      <div className="stars">
  {[...Array(5)].map((_, i) => (
    <AiFillStar key={i} />
  ))}
</div>


        <p className="review">“{testimonials[index].review}”</p>

        <div className="client">
          <h4>{testimonials[index].name}</h4>
          <span>{testimonials[index].date}</span>
        </div>
      </motion.div>
    </AnimatePresence>

    <button className="nav-btn" onClick={() => setIndex((p) => (p === testimonials.length - 1 ? 0 : p + 1))}>
      ›
    </button>
  </div>
</section>

      <style>{`
        .services {
        margin-top:-50px;
          min-height: 100vh;
          padding: 80px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
          position: relative;
          font-family: Poppins, sans-serif;
        }

        /* FLOATING SHAPES */
        .circle, .hex {
          position: absolute;
          border-radius: 50%;
          animation: floatSoft 10s ease-in-out infinite;
          z-index: 0;
        }
        .hex { clip-path: polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%); background: rgba(101,29,105,0.25); }

        .c1, .c2 { background: rgba(101,29,105,0.25); }
        .c3, .c4, .c5 { border: 2px solid #651D69; background: transparent; }
        .c1 { width: 90px; height: 90px; top: 6%; left: 6%; }
        .c2 { width: 70px; height: 70px; top: 6%; right: 10%; }
        .c3 { width: 55px; height: 55px; top: 42%; left: 5%; }
        .c4 { width: 65px; height: 65px; top: 12%; right: 5%; }
        .c5 { width: 40px; height: 40px; top: 30%; left: 50%; }

        .h1 { width: 50px; height: 50px; top: 20%; left: 40%; animation-delay: 1s; }
        .h2 { width: 35px; height: 35px; top: 50%; left: 70%; animation-delay: 2s; }
        .h3 { width: 45px; height: 45px; top: 70%; left: 30%; animation-delay: 3s; }

        @keyframes floatSoft {
          0% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
          100% { transform: translateY(0); }
        }

        /* HEADING */
        .heading {
          font-size: 48px;
          font-weight: 700;
          text-align: center;
        }
        .services-highlight {
          display: inline-block;
          background: #651D69;
          padding: 6px 14px;
          border-radius: 8px;
          color: #fff;
          box-shadow: 0 12px 35px rgba(101,29,105,0.45);
        }

        .intro {
          max-width: 720px;
          text-align: center;
          line-height: 1.8;
        }

        /* SERVICE CARDS GRID */
       
      .cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 100px; /* increase this to make more space between cards */
  width: 100%;
  max-width: 1200px;
  justify-items: center;
}


        .card {
          padding: 30px;
          min-width: 260px;
          max-width: 300px;
          display: flex;
          flex-direction: column;
          gap: 5px;
          border-radius: 16px;
        }

        .icon {
          font-size: 36px;
          color: #651D69;
          transition: transform 0.8s ease;
          width: fit-content;
        }

        .card:hover .icon {
          transform: rotate(360deg);
        }

        /* ================= FEATURED CARD ================= */
        .featured-card {
          width: 95%;
          max-width: 1200px;
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          background: rgba(255,127,0,0.15);
          backdrop-filter: blur(14px);
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 12px 36px rgba(255,127,0,0.35);
          position: relative;
          overflow: hidden;
        }

        .badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(128,128,128,0.25);
          color: #fff;
          padding: 6px 12px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .featured-left {
          flex: 1 1 250px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          flex-direction: column;
          gap: 10px;
        }

        .featured-left .icon {
          font-size: 48px;
          color: #FF7F00;
        }

        .featured-left h3 {
          font-size: 28px;
          font-weight: 700;
          text-align: center;
        }

        .featured-right {
          flex: 3 1 400px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          font-size: 16px;
          line-height: 1.6;
        }

        .hot-icon {
          font-size: 20px;
          color: #FFD700;
          animation: pulse 1.5s infinite alternate;
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
           
//         /* ================= CTA SECTION ================= */
// .services-cta {
//   position: relative;
//   width: 100%;
//   padding: 80px 20px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   text-align: center;
//   background: rgba(182, 53, 189, 0.12); /* semi-transparent purple */
//   backdrop-filter: blur(20px) saturate(180%);
//   -webkit-backdrop-filter: blur(20px) saturate(180%);
//   border-radius: 24px;
//   border: 3px solid rgba(165, 63, 170, 0.3);
//   box-shadow: 0 12px 36px rgba(164, 76, 169, 0.5);
//   overflow: hidden;

//   /* Default text color for dark theme */
//   color: white; /* this makes all text white in dark theme */
// }

// /* Light theme overrides */
// .services-cta.light-theme {
//   color: #000; /* text black in light theme */
// }

// /* CTA content */
// .services-cta .cta-content {
//   max-width: 800px;
//   z-index: 2;
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
//   align-items: center;
//   color:white;
// }

// .services-cta .cta-content.light-theme {
//   max-width: 800px;
//   z-index: 2;
//   display: flex;
//   flex-direction: column;
//   gap: 20px;
//   align-items: center;
//   color:black;
// }
// /* Headings and paragraphs inside CTA inherit text color */
// .services-cta h2,
// .services-cta p {
//   color: inherit; /* inherit from .services-cta */
// }

// .services-cta h2 {
//   font-size: 42px;
//   font-weight: 700;
// }

// .services-cta p {
//   font-size: 18px;
//   line-height: 1.6;
// }

// /* BUTTON */
// .services-cta .cta-btn {
//   padding: 12px 30px;
//   background-color: #912497ff; /* theme purple */
//   color: #fff; /* button text always white */
//   font-size: 16px;
//   font-weight: 600;
//   border: none;
//   border-radius: 50px;
//   cursor: pointer;
//   transition: all 0.3s ease;
// }
  

// .services-cta .cta-btn:hover {
//   background-color: #651D69;
// }

// /* FLOATING CIRCLES */
// .cta-circle {
//   position: absolute;
//   border-radius: 50%;
//   background: rgba(101,29,105,0.25);
//   z-index: 1;
//   animation: floatSoft 10s ease-in-out infinite;
// }

// .cta-c1 {
//   width: 120px;
//   height: 120px;
//   top: 10%;
//   left: 10%;
// }

// .cta-c2 {
//   width: 80px;
//   height: 80px;
//   bottom: 15%;
//   right: 10%;
// }

/* FLOATING ANIMATION */
@keyframes floatSoft {
  0% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}
  /* ================= TESTIMONIALS ================= */
.testimonials {
  width: 100%;
  padding: 120px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  position: relative;
}

.testimonial-wrapper {
  width: 100%;
  max-width: 900px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.testimonial-card {
  background: rgba(255, 255, 255, 0.08); /* very light glass */
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
  border-radius: 26px;
  padding: 42px;
  max-width: 650px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow:
    0 30px 60px rgba(0, 0, 0, 0.25),
    inset 0 0 0 1px rgba(255, 255, 255, 0.05);
  text-align: center;
}
.review {
  font-size: 18px;
  line-height: 1.8;
  opacity: 0.9;
}
.stars svg {
  filter: drop-shadow(0 0 6px rgba(255, 215, 0, 0.45));
}


.stars {
  display: flex;
  justify-content: center;
  gap: 6px;
  color: gold;
  font-size: 20px;
  margin-bottom: 20px;
}

.review {
  font-size: 18px;
  line-height: 1.7;
  margin-bottom: 25px;
}

.client h4 {
  font-size: 20px;
  font-weight: 700;
}

.client span {
  font-size: 14px;
  opacity: 0.7;
}

.nav-btn {
  background: rgba(101, 29, 105, 0.25);
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 28px;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}

.nav-btn:hover {
  background: #651D69;
}

@media (max-width: 768px) {
  .testimonial-wrapper {
    position: relative;
    width: 100%;
    padding-top: 30px;
  }

  .testimonial-card {
    max-width: 92%; /* ⬅️ slightly wider on mobile */
    padding: 36px;
  }

  .nav-btn {
    position: absolute;
    top: 0;
    width: 42px;
    height: 42px;
    font-size: 26px;
    background: rgba(255, 255, 255, 0.08);
    border: 2px solid rgba(180, 180, 180, 0.45);
    color: #b8b8b8;
    backdrop-filter: blur(12px);
    z-index: 10;
  }

  .nav-btn:first-of-type {
    left: 14px;
  }

  .nav-btn:last-of-type {
    right: 14px;
  }
}


/* RESPONSIVE */
@media (max-width: 768px) {
  .services-cta h2 {
    font-size: 32px;
  }
  .services-cta p {
    font-size: 16px;
  }
}
@media (max-width: 768px) {
  .testimonial-wrapper {
    position: relative;
    width: 100%;
  }

  .nav-btn {
    position: absolute;
    top: -22px; /* slightly above card */
  }

  .nav-btn:first-of-type {
    left: 12px;
  }

  .nav-btn:last-of-type {
    right: 12px;
  }
}


        @media (max-width: 900px) {
          .cards {
            grid-template-columns: 1fr;
          }
          .featured-card {
            flex-direction: column;
            text-align: center;
          }
          .featured-right {
            flex: 1 1 100%;
          }
          .badge {
            top: 10px;
            right: 10px;
          }
            @media (max-width: 910px) {
  .cards {
    grid-template-columns: 1fr;
  }
  .cards > *:last-of-type {
    min-width: 99%; /* slightly larger than default */
    max-width: 90%; /* more space for content */
  }
  .featured-card {
    flex-direction: column;
    text-align: center;
  }
  .featured-right {
    flex: 1 1 100%;
  }
  .badge {
    top: 10px;
    right: 10px;
  }
}

        }
      `}</style>
    </section>
  );
}
