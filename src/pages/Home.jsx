import { FaGithub, FaLinkedin } from "react-icons/fa";
import logo from "../assets/DEV.jpg";
function Home() {
  return (
    <div className="hero fade-in">

      <div className="hero-left">
        <img src={logo} alt="profile" />
      </div>

      <div className="hero-right">

        <h1>
          Hi, I'm <span className="gradient-text">Dev</span> 👋
        </h1>

        <h2 className="gradient-text">
          Frontend Developer | React Enthusiast
        </h2>

        <p>
          I am a passionate developer who loves building modern and interactive web applications using React.
        </p>

        <div className="hero-buttons">
          <a href="/projects" className="btn-dark">View Projects</a>
           <a href="/contact" className="btn-light">Contact Me</a>
        </div>

          
        <div className="social-icons">
          <a  href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>

        </div>

      </div>

    </div>
  );
}

export default Home;