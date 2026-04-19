import logo from "../assets/DEV.jpg";

function About() {
  return (
    <div className="hero fade-in">

      <div className="hero-left">
        <img src={logo} alt="profile" />
      </div>

      <div className="hero-right">

        <h1>
          About <span className="gradient-text">Me</span>
        </h1>

        <p>
          I am a BCA student and a frontend developer who enjoys creating modern web applications.
        </p>

        <p>
          I specialize in React, JavaScript, and building responsive user interfaces.
        </p>

        <p>
          I am currently learning advanced frontend concepts and aiming to build real-world projects.
        </p>

      </div>

    </div>
  );
}

export default About;