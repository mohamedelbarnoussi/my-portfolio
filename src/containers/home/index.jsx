import "./styles.scss"
import { useNavigate } from "react-router-dom";
import { Animate } from "react-simple-animate";
function Home() {
  const navigate=useNavigate();
  const handleVavigateToContactMePage=()=>{
    navigate("/contact")
  }
  return (
    <section className="home">
      <div className="home__text-wrapper">
        <h1>Hello I'm Mohamed  El-barnoussi
          <br />Full Stack Developer
        </h1>

      </div>
     <Animate play duration={1.5} delay={1} start={{
      transform:'translateY(550px)'
     }}
     end={{
      transform:'translatex(0px)'
     }}
     
     >
       <div className="hom__contact-me">
        <button onClick={handleVavigateToContactMePage}>Hire Me</button>
        </div>
     </Animate>
      
    </section>
  );
}

export default Home;
