import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import './NavBar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <nav className="nav container">
        <div className="brand">Samila J</div>

        <ul className={`nav__list ${open ? "nav__list--open" : ""}`}>
          <li><a href="#home" onClick={(e)=>handleNavClick(e,"#home")}>Home</a></li>
          <li><a href="#about" onClick={(e)=>handleNavClick(e,"#about")}>About</a></li>
          <li><a href="#projects" onClick={(e)=>handleNavClick(e,"#projects")}>Projects</a></li>
          <li><a href="#certification" onClick={(e)=>handleNavClick(e,"#certification")}>Certification</a></li>
          <li><a href="#contact" onClick={(e)=>handleNavClick(e,"#contact")}>Contact</a></li>
        </ul>

        <button className="nav__toggle" onClick={()=>setOpen(!open)} aria-label="toggle menu">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
    </header>
  );
}
