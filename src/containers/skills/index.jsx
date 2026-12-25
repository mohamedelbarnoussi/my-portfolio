import { useEffect, useRef, useState } from "react";
import { BsInfoCircleFill } from "react-icons/bs";
import { FaDatabase } from "react-icons/fa";
import {
  SiHtml5, SiJavascript, SiPython, SiPhp, SiMongodb, SiReact, SiRedux,
  SiNodedotjs, SiLaravel, SiTailwindcss, SiGit, SiGithub, SiDocker,
  SiPostman, SiJira, SiSonarqubeserver,
} from "react-icons/si";
import PageHeadeContent from "../../components/pageHeaderContent";
import "./styles.scss";

const groups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", Icon: SiHtml5, color: "#e34f26" },
      { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
      { name: "React.js", Icon: SiReact, color: "#61dafb" },
      { name: "Redux Toolkit", Icon: SiRedux, color: "#a47be0" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#83cd29" },
      { name: "Laravel", Icon: SiLaravel, color: "#ff2d20" },
      { name: "PHP", Icon: SiPhp, color: "#8993be" },
      { name: "Python", Icon: SiPython, color: "#ffd343" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "SQL", Icon: FaDatabase, color: "#f29111" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
    ],
  },
  {
    title: "Tools and DevOps",
    skills: [
      { name: "Git", Icon: SiGit, color: "#f05032" },
      { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
      { name: "Docker", Icon: SiDocker, color: "#2496ed" },
      { name: "Postman", Icon: SiPostman, color: "#ff6c37" },
      { name: "Jira", Icon: SiJira, color: "#2684ff" },
      { name: "SonarQube", Icon: SiSonarqubeserver, color: "#4e9bcd" },
    ],
  },
];

function SkillGroup({ title, skills }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`skills__group ${visible ? "is-visible" : ""}`}>
      <h3 className="skills__title">{title}</h3>
      <ul className="skills__grid">
        {skills.map(({ name, Icon, color }, i) => (
          <li className="skills__card" key={name} style={{ "--i": i, "--brand": color }}>
            <Icon className="skills__icon" style={{ color }} aria-hidden="true" />
            <span className="skills__name">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills">
      <PageHeadeContent headerText="Skills" icon={<BsInfoCircleFill size={40} />} />

      {groups.map((group) => (
        <SkillGroup key={group.title} {...group} />
      ))}
    </section>
  );
}

export default Skills;