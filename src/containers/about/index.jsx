

import PageHeadeContent from "../../components/pageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhone
} from "react-icons/fa";
import { Animate } from "react-simple-animate";
import "./styles.scss";

function About() {
  const contactDetails = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "your-email@gmail.com",
      link: "mailto:your-email@gmail.com"
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      value: "My LinkedIn Profile",
      link: "https://www.linkedin.com/in/your-profile"
    },
    {
      icon: <FaGithub />,
      label: "GitHub",
      value: "My GitHub Profile",
      link: "https://github.com/your-username"
    },
    {
      icon: <FaPhone />,
      label: "Phone",
      value: "+212 763747829",
      link: "tel:+2126XXXXXXXX"
    }
  ];

  return (
    <section id="about" className="about">
      <PageHeadeContent
        headerText="About me"
        icon={<BsInfoCircleFill size={40} />}
      />

      <div className="about__content">

        <Animate
          play
          duration={1.5}
          start={{ transform: "translateX(-200px)", opacity: 0 }}
          end={{ transform: "translateX(0)", opacity: 1 }}
        >
          <div className="about__content__image">
            <img
              src="/image.png"
              alt="Mohamed El-Barnoussi"
            />

            <div className="about__content__image__badge">
              &lt;code /&gt; with passion
            </div>
          </div>
        </Animate>

        <Animate
          play
          duration={1.5}
          delay={0.3}
          start={{ transform: "translateX(200px)", opacity: 0 }}
          end={{ transform: "translateX(0)", opacity: 1 }}
        >
          <div className="about__content__description">

            <h2>Who I Am</h2>

            <p>
              I'm <span>Mohamed El-Barnoussi</span>, a passionate
              Full Stack Developer from Morocco. I enjoy building
              modern web applications and transforming ideas into
              practical digital solutions.

              <br /><br />

              I have experience with React, Laravel, PHP,
              JavaScript and SQL. I'm always motivated to learn
              new technologies, improve my skills and work on
              challenging projects.

              <br /><br />

              My goal is to become a professional Software
              Engineer and create innovative digital solutions.
            </p>

            <div className="about__content__description__contact">
              {contactDetails.map((item, index) => (
                <a
                  href={item.link}
                  key={index}
                  target={item.label === "Email" ||
                    item.label === "Phone" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item__icon">
                    {item.icon}
                  </span>

                  <div className="contact-item__details">
                    <h4>{item.label}</h4>
                    <span>{item.value}</span>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </Animate>

      </div>
    </section>
  );
}
export default About;
