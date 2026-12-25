import { FiMapPin, FiPhoneCall, FiChevronRight } from "react-icons/fi";
import { BsInfoCircleFill } from "react-icons/bs";
import PageHeadeContent from "../../components/pageHeaderContent";
import "./styles.scss";

const MY_EMAIL = "mohamedelbarnoussi44@gmail.com";
const MY_PHONE = "+212 7 63 74 78 29";
const MY_CITY = "Fes, Morocco";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.target);

    const subject = encodeURIComponent(
      `Portfolio message from ${data.get("name")}`
    );

    const body = encodeURIComponent(
      `Name: ${data.get("name")}\n` +
      `Email: ${data.get("email")}\n` +
      `Phone: ${data.get("phone") || "Not provided"}\n\n` +
      `Message: ${data.get("message")}`
    );

    window.location.href =
      `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact">

      <PageHeadeContent
        headerText="Contact Me"
        icon={<BsInfoCircleFill size={40} />}
      />

      <div className="contact__container">

        <header className="contact__header">


          <h2>Get In Touch</h2>

          <p className="contact__subtitle">
            Have a question or need assistance?
            Feel free to reach out! I'm here to help
            and would love to hear from you.
          </p>

        </header>

        <div className="contact__content">

          <div className="contact__details">

            <p className="contact__intro">
              I value your feedback and inquiries.
              Whether you have a project in mind,
              need technical support, or just want
              to say hello, I am ready to assist you.
              Let's start a conversation!
            </p>

            <div className="contact__info">

              <span className="contact__icon">
                <FiMapPin />
              </span>

              <div>
                <h4>My Address</h4>
                <p>{MY_CITY}</p>
              </div>

            </div>

            <div className="contact__info">

              <span className="contact__icon">
                <FiPhoneCall />
              </span>

              <div>
                <h4>Contact</h4>

                <p>Mobile: {MY_PHONE}</p>

                <p>
                  Email:{" "}
                  <a href={`mailto:${MY_EMAIL}`}>
                    {MY_EMAIL}
                  </a>
                </p>
              </div>

            </div>

          </div>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
          >

            <h3>Ready to Get Started?</h3>

            <label>
              Name *
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
              />
            </label>

            <label>
              Email *
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                required
              />
            </label>

            <label>
              Phone (optional)
              <input
                type="tel"
                name="phone"
                placeholder="Your phone number"
              />
            </label>

            <label>
              Message *
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              />
            </label>

            <button type="submit">
              Send Message
              <FiChevronRight />
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;