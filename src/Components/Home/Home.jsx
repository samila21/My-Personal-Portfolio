import React from "react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";  // ✅ Import Framer Motion
import "./Home.css";
import home from "../../assets/home.jpg";

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="container home__container">
        {/* Left side photo */}
        <motion.div
          className="home__photo"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={home} alt="Samila" />
        </motion.div>

        {/* Right side content */}
        <motion.div
          className="home__content"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>
            I'm <span>Samila</span>
          </h1>
          <h2>Full Stack Developer</h2>
          <p>
            Passionate about building modern, responsive, and user-friendly Web
            Applications.
          </p>

          {/* Social Icons */}
          <div className="home__socials">
            <motion.a
              href="https://github.com/samila21"
              whileHover={{ scale: 1.2 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/samila-js"
              whileHover={{ scale: 1.2 }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href="https://wa.me/9342560552"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
            >
              <FaWhatsapp />
            </motion.a>
            <motion.a
              href="mailto:samilasami21@gmail.com"
              whileHover={{ scale: 1.2 }}
            >
              <FaEnvelope />
            </motion.a>
          </div>

          {/* Resume Button */}
          <motion.a
            href="https://drive.google.com/file/d/1Xwtt6sQJUwxc1kdLN9tnGM1mN6BciU2J/view?usp=sharing"
            className="btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
