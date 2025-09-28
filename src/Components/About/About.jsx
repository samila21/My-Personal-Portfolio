import React from "react";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaFigma, FaGit, FaGithub,FaNodeJs } from "react-icons/fa";
import { SiTailwindcss } from 'react-icons/si';
import { SiMongodb, SiExpress } from "react-icons/si";
import { motion } from "framer-motion"; // ✅ Import Framer Motion
import "./About.css";

export default function About() {
  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: { 
      transition: { staggerChildren: 0.2 } // stagger skills
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="about">
      <div className="container about__container">
        
        {/* Heading */}
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About Me
        </motion.h2>
        
        {/* Small description */}
        <motion.p 
          className="about__text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Hi, I’m <span>Samila</span>. I’m a passionate Full Stack Developer with a strong foundation in modern web technologies.
Experienced in creating responsive UIs and scalable back-end systems.
Skilled in React, Node.js, and database management.
Passionate about building efficient, user-friendly applications
        </motion.p>

        {/* Skills */}
        <div className="skills">
          <h3 className="skills__title">My Skills</h3>
          <motion.div 
            className="skills__grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[ 
              {icon: FaHtml5, name: 'HTML', color: 'html'},
              {icon: FaCss3Alt, name: 'CSS', color: 'css'},
              {icon: FaJsSquare, name: 'JavaScript', color: 'js'},
              {icon: FaReact, name: 'React', color: 'react'},
              {icon: SiTailwindcss, name: 'Tailwind CSS', color: 'tailwind'},
              {icon: FaGit, name: 'Git', color: 'git'},
              {icon: FaGithub, name: 'GitHub', color: 'github'},
              {icon: FaNodeJs, name: 'Node.js', color: 'node'},
                {icon: SiExpress, name: 'Express.js', color: 'express'},
              {icon: SiMongodb, name: 'MongoDB', color: 'mongodb'},
            
            ].map((skill, index) => (
              <motion.div 
                className="skill" 
                key={index}
                variants={itemVariants}
              >
                <skill.icon className={`skill__icon ${skill.color}`} />
                <p>{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
