import { motion } from "framer-motion";
import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiUser,
  FiMessageSquare,
  FiEdit,
  FiBriefcase,
} from "react-icons/fi";
import bgImage from "../assets/Sbg.png";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const services = [
    "Web Development",
    "App Development",
    "UI / UX Design",
    "Digital Marketing",
    "SEO Optimization",
    "Email Marketing",
    "Brand Identity",
    "WordPress Development",
    "Shopify Development",
    "E-commerce Solutions",
    "Custom Software",
  ];

  // 🔐 EmailJS IDs
  const SERVICE_ID = "service_ci4mf9g";
  const TEMPLATE_ID = "template_4936n48";
  const PUBLIC_KEY = "HposeVbT73_5fkdgk";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    service: "",
    message: "",
  });

  const [toast, setToast] = useState({ show: false, type: "", text: "" });
  const [open, setOpen] = useState(false);

  const showToast = (type, text) => {
    setToast({ show: true, type, text });
    setTimeout(() => setToast({ show: false, type: "", text: "" }), 3000);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.subject ||
      !form.service ||
      !form.message
    ) {
      showToast("error", "Please fill in all fields");
      return;
    }

    if (!form.email.includes("@")) {
      showToast("error", "Please enter a valid email address");
      return;
    }

    const templateParams = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      service: form.service,
      message: form.message,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        showToast("success", "Message sent successfully 🚀");
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          service: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        showToast("error", "Failed to send message ❌");
      });
  };

  return (
    <section className="contact">
      {toast.show && <div className={`toast ${toast.type}`}>{toast.text}</div>}

      <span className="circle c1"></span>
      <span className="circle c2"></span>
      <span className="circle c3"></span>
      <span className="circle c4"></span>

      <h2 className="heading">
        Get In{" "}
        <motion.span
          className="touch"
          initial={{ y: -140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          Touch
        </motion.span>
      </h2>

      <p className="intro">
        Let’s start a conversation and explore how Nuvayra can transform your
        ideas into powerful digital solutions.
      </p>

      <div className="contact-wrapper">
        <motion.div
          className="left"
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h3>
            Crafting Digital Experiences{" "}
            <span className="matter">That Matter</span>
          </h3>

          <p>
            Whether you’re launching a new idea or scaling an existing product,
            our team is here to guide you with strategy, creativity, and
            technology.
          </p>

          <div className="info">
            <div><FiMail /><span>nuvayratech@gmail.com</span></div>
            <div><FiPhone /><span>+92 318 0063986</span></div>
            <div><FiMapPin /><span>Nuvayra Tech, Block F FDA City, Faisalabad</span></div>
          </div>
        </motion.div>

        <motion.form
          className="form"
          onSubmit={handleSubmit}
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="field"><FiUser /><input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" /></div>
          <div className="field"><FiMail /><input name="email" value={form.email} onChange={handleChange} placeholder="Email Address" /></div>
          <div className="field"><FiPhone /><input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" /></div>
          <div className="field"><FiEdit /><input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" /></div>

          <div className="field select custom">
            <FiBriefcase />
            <div className="custom-select" onClick={() => setOpen(!open)}>
              <span className={!form.service ? "placeholder" : ""}>
                {form.service || "Select a Service"}
              </span>
              <span className="arrow">▾</span>
            </div>

            {open && (
              <div className="options">
                {services.map((s, i) => (
                  <div
                    key={i}
                    className="option"
                    onClick={() => {
                      setForm({ ...form, service: s });
                      setOpen(false);
                    }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="field textarea">
            <FiMessageSquare />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message" />
          </div>

          <button type="submit">Send Message</button>
        </motion.form>
      </div>

      <style>{
        `
        .contact { padding: 110px 40px; min-height: 100vh; position: relative; font-family: Poppins, sans-serif; }
        .contact::before { content: ""; position: absolute; inset: 0; background: url(${bgImage}) center/cover no-repeat; opacity: .15; z-index: -1; }

        .toast { position: fixed; top: 20px; right: 20px; padding: 14px 22px; border-radius: 10px; color: #fff; z-index: 999; }
        .toast.error { background: #dc2626; } .toast.success { background: #16a34a; }

        .circle { position: absolute; border-radius: 50%; animation: float 12s ease-in-out infinite; }
        .c1 { width: 80px; height: 80px; top: 10%; left: 10%; background: rgba(101,29,105,.25); }
        .c2 { width: 50px; height: 50px; top: 30%; right: 15%; border:2px solid #651D69; }
        .c3 { width: 70px; height: 70px; bottom: 20%; left: 20%; border:2px solid #651D69; }
        .c4 { width: 40px; height: 40px; bottom: 10%; right: 25%; background: rgba(101,29,105,.25); }

        .heading { font-size: 48px; text-align: center; font-weight: 700; }
        .touch { background: linear-gradient(135deg,#651D69,#8b2f92); padding: 6px 14px; border-radius: 8px; color: #fff; }

        .contact-wrapper { max-width: 1200px; margin: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; }
        .form { background: rgba(255,255,255,.08); backdrop-filter: blur(14px); padding: 40px; border-radius: 20px; display: flex; flex-direction: column; gap: 18px; }

        .field { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,.08); padding: 14px 16px; border-radius: 12px; position: relative; }
        .field input, .field textarea { background: none; border: none; outline: none; width: 100%; color: var(--text); font-size: 15px; font-family: inherit; }

        /* CUSTOM DROPDOWN */
        .custom-select { display: flex; justify-content: space-between; width: 100%; cursor: pointer; font-size: 15px; color: var(--text); }
        .custom-select .placeholder { color: var(--text); }
        .arrow { color: #651D69; }

        .options { position: absolute; top: 110%; left: 0; right: 0; background: #fff; border-radius: 12px; overflow: hidden; z-index: 99; box-shadow: 0 10px 30px rgba(0,0,0,.15); }
        .option { padding: 12px 16px; color: #6b7280; cursor: pointer; }
        .option:hover { background: #f3f4f6; }

        button { padding: 14px; border-radius: 12px; background: var(--blue); color: #fff; font-weight: 600; cursor: pointer; }
        .contact {
          padding: 110px 40px;
          min-height: 100vh;
          position: relative;
          font-family: Poppins, sans-serif;
        }
          .form {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.18),
    rgba(255, 255, 255, 0.06)
  );
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  border-radius: 22px;
  padding: 42px;

  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);

  display: flex;
  flex-direction: column;
  gap: 18px;
}


        .contact::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url(${bgImage}) center/cover no-repeat;
          opacity: 0.15;
          z-index: -1;
        }

        /* INTRO RESTORED */
        .intro {
          text-align: center;
          max-width: 720px;
          margin: 20px auto 80px;
          line-height: 1.6;
        }

        .heading {
          font-size: 48px;
          text-align: center;
          font-weight: 700;
        }

        .touch {
          background: linear-gradient(135deg,#651D69,#8b2f92);
          padding: 6px 14px;
          border-radius: 8px;
          color: #fff;
        }

        .contact-wrapper {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
        }

        /* LEFT HEADING FIXED */
        .left-heading {
          font-size: 36px;
          margin: 20px 0;
        }

        .matter {
          background: #6b7280;
          color: #fff;
          padding: 4px 12px;
          border-radius: 6px;
          margin-left: 6px;
        }

        .form {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(14px);
          padding: 40px;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .field {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255,255,255,0.08);
          padding: 14px 16px;
          border-radius: 12px;
          position: relative;
        }

        .field input,
        .field textarea {
          background: none;
          border: none;
          outline: none;
          width: 100%;
          color: var(--text);
          font-size: 15px;
        }

        /* DROPDOWN COMPACT FIX */
        .custom-select {
          display: flex;
          justify-content: space-between;
          width: 100%;
          font-size: 15px;
          cursor: pointer;
        }

        .options {
          position: absolute;
          top: 105%;
          left: 0;
          right: 0;
          background: #fff;
          border-radius: 10px;
          overflow: hidden;
          z-index: 99;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        }

        .option {
          padding: 8px 14px;
          font-size: 14px;
          color: #6b7280;
          cursor: pointer;
        }

        .option:hover {
          background: #f3f4f6;
        }

        button {
          padding: 14px;
          border-radius: 12px;
          background: var(--blue);
          color: #fff;
          font-weight: 600;
        }
          .left h3 {
  font-size: 42px;
  line-height: 1.2;
  margin-top: 20px;
}

.matter {
  display: inline-block;
  margin-top: 10px;
  background: #6b7280;
  color: #fff;
  padding: 6px 14px;
  border-radius: 8px;
}
.info {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 30px;
}

.info div {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  line-height: 1.6;
}

.info svg {
  font-size: 22px;
  stroke-width: 2.5;
  color: #651D69;
  margin-top: 2px;
}

.info span {
  font-size: 15px;
}
.field.textarea {
  align-items: flex-start;
}

.field.textarea svg {
  margin-top: 6px;
}


        @media(max-width:900px){
          .contact-wrapper { grid-template-columns: 1fr; }
        }

        @media(max-width:900px){ .contact-wrapper { grid-template-columns: 1fr; } }
      `
        }</style>
    </section>
  );
}
