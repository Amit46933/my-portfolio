import manisha from "../assets/Subject 2.png"
import { useEffect, useState } from "react";
const Home = ({ data }) => {
  const [nameText, setNameText] = useState("");
  const [roleText, setRoleText] = useState("");
  const [showWalker, setShowWalker] = useState(false);
  const fullName = "Hi 👋 I'm Amit";
  const fullRole = "Java Full Stack Developer";
  useEffect(() => {
    let i = 0;
    const nameInterval = setInterval(() => {
      setNameText(fullName.slice(0, i));
      i++;
      if (i > fullName.length) {
        clearInterval(nameInterval);
        let j = 0;
        const roleInterval = setInterval(() => {
          setRoleText(fullRole.slice(0, j));
          j++;
          if (j > fullRole.length) {
            clearInterval(roleInterval);
            setShowWalker(true);
          }
        }, 80);
      }
    }, 80);
    return () => {};
  }, []);
  return (
    <section className="home-section" id="home">
      <div className="hero-left">
        <h1 className="typewriter">{nameText}</h1>
        <h2 className="role-text">{roleText}</h2>
        <p>{data.description}</p>
        <a href={data.cv} download>
          <button className="download-btn">Download CV</button>
        </a>
      </div>
      <div className="hero-right">
        <img src={manisha} alt="Amit" />
      </div>
      {showWalker && (
        <div className="walking-container">
          <div className="speech">Welcome to my portfolio website 👋</div>
          <div className="walking-man">🚶‍♂️</div>
        </div>
      )}
    </section>
  );
};
export default Home;
