import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Projects.css";

// Example imports (replace with your real images)
import project_1 from "../../assets/project-1.png";
import project_2 from "../../assets/project-2.png";
import project_3 from "../../assets/project-3.png";
import project_4 from "../../assets/project-4.png";
import project_5 from "../../assets/project-5.png";
// import project_6 from "../../assets/project-6.png";
import project_7 from "../../assets/project-7.png";
import project_8 from "../../assets/project-8.png";
import project_9 from "../../assets/project-9.png";
import project_10 from "../../assets/project-10.png";
import project_11 from "../../assets/project-11.png";
import project_12 from "../../assets/project-12.png";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const projectsData = [
    // ===== JavaScript Projects (5) =====
    {
      id: 1,
      title: "Text To Voice Generator",
      category: "javascript",
      img: project_1,
      github: "https://github.com/samila21/Text-To-Voice-Generator.git",
      demo: "https://samila21.github.io/Text-To-Voice-Generator/",
    },
    {
      id: 2,
      title: "Movie App",
      category: "javascript",
      img: project_2,
      github: "https://github.com/samila21/Movie-App",
      demo: "https://weather-app-react-gw25.vercel.app/",
    },
    {
      id: 3,
      title: "Ecommerce Website",
      category: "javascript",
      img: project_3,
      github: "https://github.com/samila21/Ecommerce-Website.git",
      demo: "https://samila21.github.io/Ecommerce-Website/",
    },
    {
      id: 4,
      title: "To Do App",
      category: "javascript",
      img: project_4,
      github: "https://github.com/samila21/To-Do-App.git",
      demo: "https://github.com/samila21/To-Do-App.git",
    },
    {
      id: 5,
      title: "Image Search App",
      category: "javascript",
      img: project_5,
      github: "https://github.com/samila21/Image-Search-App.git",
      demo: "https://samila21.github.io/Image-Search-App/",
    },

    // ===== React Projects (5) =====
    {
      id: 7,
      title: "College Website",
      category: "react",
      img: project_7,
      github: "https://github.com/samila21/College-Website.git",
      demo: "https://college-website-ik4n.vercel.app/",
    },
    {
      id: 8,
      title: "Digital Agency AI",
      category: "react",
      img: project_8,
      github: "https://github.com/samila21/digital-agency.git",
      demo: "https://digital-agency-beryl-pi.vercel.app",
    },
    {
      id: 9,
      title: "AI Chatbot",
      category: "react",
      img: project_9,
      github: "https://github.com/samila21/AI-Chatbot.git",
      demo: "https://ai-chatbot-livid-zeta.vercel.app",
    },
    {
      id: 10,
      title: "Jerlin Portfolio",
      category: "react",
      img: project_10,
      github: "https://github.com/samila21/my-portfolio1.git",
      demo: "https://my-portfolio1-git-main-samila-js-projects.vercel.app/",
    },
    {
      id: 11,
      title: "Hospital Management System with AI ",
      category: "react",
      img: project_11,
      github: "https://github.com/samila21/AI-Hospital-Management-System-.git",
      demo: "https://github.com/samila21/AI-Hospital-Management-System-.git",
    },

    // ===== Full Stack Projects (1) =====
    {
      id: 12,
      title: "AI Blog App",
      category: "fullstack",
      img: project_12,
      demo: "https://www.figma.com/proto/Y6XTANy5u29dbrsOvVLrT5/Untitled?node-id=0-1&t=8ApmMyOeR9lseo6e-1",
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="container projects__container">
        <h2 className="section-title">Projects</h2>

        {/* Filter Buttons */}
        <div className="projects__filters">
          <button
            className={filter === "javascript" ? "active" : ""}
            onClick={() => setFilter("javascript")}
          >
            JavaScript
          </button>
          <button
            className={filter === "react" ? "active" : ""}
            onClick={() => setFilter("react")}
          >
            React
          </button>
          <button
            className={filter === "fullstack" ? "active" : ""}
            onClick={() => setFilter("fullstack")}
          >
            Full Stack
          </button>
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
        </div>

        {/* Project Grid */}
        <div className="projects__grid">
          {filteredProjects.map((project) => (
            <div className="project__card" key={project.id}>
              <img src={project.img} alt={project.title} />
              <div className="project__overlay">
                <h3>{project.title}</h3>
                <div className="project__icons">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <FaGithub />
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
