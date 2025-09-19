import React from "react";
import "./Education.css";

export default function Education() {
  const educationData = [
    {
      year: "2023 - 2025",
      degree: "Master of Computer Applications (MCA)",
      institution: "Dr.SNS Rajalakshmi College of Arts and Science, Coimbatore",
      description: "CGPA - 8.9",
    },
    {
      year: "2020 - 2023",
      degree: "Bachelor of Physics",
      institution: "Women's Christian College ,Nagercoil",
      description: "CGPA - 8.1",
    },
    {
      year: "2019",
      degree: "Higher Secondary",
      institution: "St. Joseph's Higher Secondary School, Mulagumoodu.",
      description: "Percentage - 59%",
    },
  ];

  return (
    <section id="education" className="education">
      <div className="container education__container">
        <h2 className="section-title">Education</h2>

        <div className="education__timeline">
          {educationData.map((edu, index) => (
            <div className="education__card" key={index}>
              <span className="education__year">{edu.year}</span>
              <h3 className="education__degree">{edu.degree}</h3>
              <h4 className="education__institution">{edu.institution}</h4>
              <p className="education__desc">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
