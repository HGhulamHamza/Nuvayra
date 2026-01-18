import { motion } from "framer-motion";
import { style } from "framer-motion/client";
import { useNavigate } from "react-router-dom";




export default function ServicesCTA({ theme = "dark" }) {
    const navigate = useNavigate();
    
  return (
    <section className={`services-cta ${theme === "light" ? "light-theme" : ""}`}>
      <div className="cta-content">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Ready to transform your business?
        </motion.h2>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Let's discuss how our services can help you achieve your goals.
        </motion.p>

         <button
  className="cta-btn"
  onClick={() => navigate("/contact")}
>
  Get in Touch
</button>
      </div>

      <span className="cta-circle cta-c1"></span>
      <span className="cta-circle cta-c2"></span>
      <style>{`
    /* ================= CTA SECTION ================= */
.services-cta {
   margin-top:100px;
   margin-left:10px;
  position: relative;
  width: 90%;
  padding: 80px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: rgba(182, 53, 189, 0.12);
  backdrop-filter: blur(20px) saturate(180%);
  border-radius: 24px;
  border: 3px solid rgba(165, 63, 170, 0.3);
  box-shadow: 0 12px 36px rgba(164, 76, 169, 0.5);
  overflow: hidden;
  color: white;
}
  

.services-cta.light-theme {
  color: #000;
}

.cta-content {
  max-width: 800px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}

.services-cta h2 {
  font-size: 42px;
  font-weight: 700;
}

.services-cta p {
  font-size: 18px;
  line-height: 1.6;
}

.cta-btn {
  padding: 12px 30px;
  background-color: #912497;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cta-btn:hover {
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

@keyframes floatSoft {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
`}
</style>
    </section>
    
  );
}
