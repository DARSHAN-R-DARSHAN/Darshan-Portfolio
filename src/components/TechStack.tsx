import { useEffect } from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiGo,
  SiGithub,
  SiGit,
  SiFigma,
  SiDocker,
  SiPostgresql,
  SiReact,
  SiBootstrap
} from "react-icons/si";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/TechStack.css";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "HTML", icon: <SiHtml5 color="#E34F26" /> },
  { name: "CSS", icon: <SiCss color="#1572B6" /> },
  { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
  { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
  { name: "Python", icon: <SiPython color="#3776AB" /> },
  { name: "C++", icon: <SiCplusplus color="#00599C" /> },
  { name: "Go", icon: <SiGo color="#00ADD8" /> },
  { name: "GitHub", icon: <SiGithub color="#FFFFFF" /> },
  { name: "Git", icon: <SiGit color="#F05032" /> },
  { name: "Figma", icon: <SiFigma color="#F24E1E" /> },
  { name: "Docker", icon: <SiDocker color="#2496ED" /> },
  { name: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> },
  { name: "React", icon: <SiReact color="#61DAFB" /> },
  { name: "Bootstrap", icon: <SiBootstrap color="#7952B3" /> },
];

const TechStack = () => {
  useEffect(() => {
    const cards = gsap.utils.toArray('.tech-card');

    // Only animate if cards are found and ScrollTrigger is properly loaded
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tech-grid",
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  return (
    <div className="techstack-section" id="techstack">
      <div className="techstack-header">
        <h4>My <span>Talent</span></h4>
        <h2><span>Professional</span> Skills</h2>
      </div>

      <div className="tech-grid">
        {skills.map((skill, index) => (
          <div key={index} className="tech-card">
            <div className="tech-icon">{skill.icon}</div>
            <p className="tech-name">{skill.name}</p>
          </div>
        ))}
      </div>

      {/* Background decoration lines */}
      <div className="bg-lines"></div>
    </div>
  );
};

export default TechStack;
