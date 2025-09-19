import React from "react";
import "./Certification.css";

export default function Certification() {
  const certificationsData = [
    {
      id: 1,
      title: "Cloud Computing workshop",
      issuer: "SNS Square Consultancy Services Pvt Ltd.,",
      certificateLink: "https://drive.google.com/file/d/1aRoKnIroFqAaJFV-vW_fplVLmgRhLqXR/view?usp=sharing",
    },
    {
      id: 2,
      title: "International Conference",
      issuer: "PSG College of Thechnology, Coimbatore.",
      certificateLink: "https://drive.google.com/file/d/1Us7MIGwGZmT4XR6LqacEIcqlCib1QzdU/view?usp=sharing",
    },
    {
      id: 3,
      title: "Career Essentials in Generative AI",
      issuer: "Linkedin",
      certificateLink: "https://drive.google.com/file/d/1PEDleqE2R5GkVz-HSkCzWSFwz9KC_CFb/view?usp=sharing",
    },
   
  ];

  return (
    <section id="certification" className="certifications">
      <div className="container certifications__container">
        <h2 className="section-title">Certifications</h2>

        <div className="certifications__grid">
          {certificationsData.map((cert) => (
            <div className="certification__card" key={cert.id}>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <a
                href={cert.certificateLink}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                Get Certificate
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
