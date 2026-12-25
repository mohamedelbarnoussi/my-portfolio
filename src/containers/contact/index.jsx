import React from "react";
import "./styles.scss";
import PageHeadeContent from "../../components/pageHeaderContent";
import { BsInfoCircleFill } from "react-icons/bs";
function Contact() {
  return (
    <div>
          <section id="contact" className="contact">
        <PageHeadeContent  headerText="Contact me" icon={<BsInfoCircleFill size={40}/>} />
        <div className="">
        <label htmlFor="">Name</label>
        <input type="text"  />
        </div>
      </section>
    </div>
  );
}

export default Contact;