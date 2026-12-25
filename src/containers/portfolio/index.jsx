import { BsInfoCircleFill } from "react-icons/bs";
import PageHeadeContent from "../../components/pageHeaderContent";

function Portfolio() {
  return (
    <div>
      <section id="about" className="about">
        <PageHeadeContent headerText="portfolio" icon={<BsInfoCircleFill size={40} />} />

      </section>

    </div>
  );
}

export default Portfolio;