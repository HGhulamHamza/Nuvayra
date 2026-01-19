import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiInstagram, FiLinkedin } from "react-icons/fi";
import bgImage from "../assets/Sbg.png";
import arishaImg from "../assets/Arisha.jpeg"; // ✅ add your images in assets/team folder
import aliImg from "../assets/Ali.jpg";
import malaikaImg from "../assets/Malaika.jpeg";
import hamzaImg from "../assets/hamza.jpeg";
import zuhaImg from "../assets/Zuha.jpeg";
import razaImg from "../assets/baner.png";
import ammarImg from "../assets/baner.png";
import amnaImg from "../assets/Amna.jpeg";
import ruhaImg from "../assets/Ruha.jpeg";
import RazaImg from "../assets/Raza.jpeg"

export default function Team() {
  const [dark, setDark] = useState(true); // optional if toggle inside navbar

const teamMembers = [
  {
    name: "Arisha Mazhar",
    role: "Founder & CEO",
    description: "Strategic business developer with 7 years of experience in business growth and digital marketing.",
    image: arishaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  {
    name: "Ali Husnain Tahir",
    role: "Co-founder",
    description: "Digital marketing expert driving campaigns and growth strategies for diverse businesses.",
    image: aliImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  {
    name: "Malaika Shaheen",
    role: "Shopify & E-commerce Expert",
    description: "Specialist in Shopify stores and e-commerce platforms, optimizing online sales experiences.",
    image: malaikaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  {
    name: "Ghulam Hamza",
    role: "Full Stack Web Developer",
    description: "Website developer creating scalable, responsive web applications with modern technologies.",
    image: hamzaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  {
    name: "Zuha Fatima",
    role: "Graphic Designer",
    description: "Creative graphic designer crafting visual identities, branding, and engaging design assets.",
    image: zuhaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  {
    name: "Raza Hameed",
    role: "App Development Expert",
    description: "iOS and Android app developer delivering smooth, high-performance mobile experiences.",
    image: RazaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  // {
  //   name: "Ammar Asghar",
  //   role: "Digital Marketing & SEO Specialist",
  //   description: "SEO and email marketing specialist optimizing campaigns to maximize digital reach.",
  //   image: ammarImg,
  //   insta: "https://www.instagram.com/nuvayratech/",
  //   linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  // },
  {
    name: "Amna Tehreem",
    role: "WordPress Developer",
    description: "Experienced WordPress developer building robust websites and custom themes with precision.",
    image: amnaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  },
  {
    name: "Ruha Sawar Khan",
    role: "Client Relationship Manager",
    description: "Social Media Manager with 4 years of proven expereince in content strategy and audience growth",
    image: ruhaImg,
    insta: "https://www.instagram.com/nuvayratech/",
    linkedin: "https://www.linkedin.com/company/nuvayraofficial/?viewAsMember=true",
  }
];


  return (
    <section className="team">
      {/* ================= FLOATING SHAPES ================= */}
      <span className="circle c1"></span>
      <span className="circle c2"></span>
      <span className="circle c3"></span>
      <span className="circle c4"></span>
      <span className="circle c5"></span>

      {/* ================= HEADING ================= */}
      <h2 className="heading">
        Meet{" "}
        <motion.span
          className="nuvayrians"
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          Nuvayrians
        </motion.span>
      </h2>

      <p className="intro">
        Our team is a blend of creative minds, technical experts, and strategic thinkers who bring your digital ideas to life.
      </p>

      {/* ================= TEAM CARDS ================= */}
      <div className="cards">
        {teamMembers.map((member, i) => (
          <motion.div
            className="card"
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="img-wrapper">
              <img src={member.image} alt={member.name} />
            </div>
            <h3 className="name">{member.name}</h3>
            <h4 className="role">{member.role}</h4>
            <p className="desc">{member.description}</p>
            <div className="socials">
              <a href={member.insta}><FiInstagram /></a>
              <a href={member.linkedin}><FiLinkedin /></a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ================= STYLES ================= */}
      <style>{`
        .team {
          margin-top:-40px;
          padding: 100px 40px;
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          font-family: 'Poppins', sans-serif;
        }

        .team::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url(${bgImage}) center/cover no-repeat;
          opacity: 0.15;
          z-index: -1;
        }

        /* FLOATING SHAPES */
        .circle {
          position: absolute;
          border-radius: 50%;
          animation: float 12s ease-in-out infinite;
          z-index: 0;
        }
        .c1, .c2 { background: rgba(101,29,105,0.15); }
        .c3, .c4, .c5 { border: 2px solid #651D69; background: transparent; }
        .c1 { width: 80px; height: 80px; top: 10%; left: 15%; animation-duration: 12s; }
        .c2 { width: 60px; height: 60px; top: 30%; right: 10%; animation-duration: 8s; }
        .c3 { width: 50px; height: 50px; top: 50%; left: 5%; animation-duration: 10s; }
        .c4 { width: 70px; height: 70px; top: 20%; right: 25%; animation-duration: 14s; }
        .c5 { width: 40px; height: 40px; top: 40%; left: 60%; animation-duration: 11s; }
        @keyframes float { 0% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-20px) rotate(180deg); } 100% { transform: translateY(0) rotate(360deg); } }

        /* HEADING */
        .heading { font-size: 48px; font-weight: 700; text-align: center; }
        .nuvayrians { display: inline-block; background: var(--blue); padding: 6px 14px; border-radius: 8px; color: #fff; box-shadow: 0 10px 25px rgba(101,29,105,0.45); }

        .intro { max-width: 720px; text-align: center; line-height: 1.8; font-size: 18px; color: var(--text); }

        /* CARDS */
        .cards { display: flex; flex-wrap: wrap; gap: 30px; justify-content: center; margin-top: 50px; }
        .card {
          background: rgba(185, 151, 151, 0.05);
          border-radius: 20px;
          width: 260px;
          padding: 24px;
          border:1px solid purple;
          text-align: center;
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 20px rgba(150, 44, 156, 0.1);
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: all 0.3s ease;
        }
        body[data-theme="light"] .card { background: rgba(245,245,245,0.5); box-shadow: 0 10px 30px rgba(101,29,105,0.15); }
        body[data-theme="dark"] .card { background: rgba(30,10,40,0.25); }

        .card:hover { box-shadow: 0 15px 40px rgba(173, 52, 180, 0.5); }

        .img-wrapper { width: 120px; height: 120px; margin: 0 auto; border-radius: 50%; overflow: hidden; }
        .img-wrapper img { width: 100%; height: 100%; object-fit: cover; }

        .name { color: var(--blue); font-size: 20px; font-weight: 600; margin-top: 10px; }
        .role { color: #6b7280; font-size: 15px; font-weight: 500; }
        .desc { font-size: 14px; color: var(--text); line-height: 1.6; min-height: 40px; }

        .socials { display: flex; justify-content: center; gap: 16px; margin-top: 8px; }
        .socials a { color: var(--text); font-size: 20px; transition: color 0.3s; }
        .socials a:hover { color: var(--blue); }

        @media(max-width:900px) { .cards { gap: 20px; } .card { width: 100%; max-width: 300px; } }
      `}</style>
    </section>
  );
}
