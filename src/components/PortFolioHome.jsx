import Navbar from "./NavBar";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";
const PortfolioHome = () => {
  const data = {
  footer: {
  name: "Amit",
  year: new Date().getFullYear(),
  socialLinks: {
    github: "https://github.com/yourgithubusername",
    instagram: "https://www.instagram.com/amitpradhan46933/?__pwa=1#",
    facebook: "https://www.facebook.com/",
    whatsapp: "https://wa.me/919658983063"
  }
},
    hero: {
      greeting: "Hii I'm Amit",
      role: "I am a Java Full Stack Developer",
      description: "skilled in building both the front-end and back-end of web applications. I create responsive, user-friendly interfaces and develop secure, scalable server systems.",
      cv: "/Amit_CV.pdf"
    },
    about: {
      title: "About Me",
      text: "I am a passionate and dedicated software developer with a strong interest in building modern, scalable, and user-friendly web applications. Skilled in Java, React.js, and full-stack development concepts, I enjoy transforming ideas into real digital experiences through clean code and thoughtful design. I am continuously learning new technologies, improving problem-solving skills, and exploring best development practices to deliver efficient solutions. With a growth mindset and collaborative approach, I aim to contribute to impactful projects while evolving as a versatile and reliable developer."
    },
    skills: [
      "HTML / CSS / JavaScript",
      "React js",
      "Responsive Design",
      "SQL / JDBC / MySQL",
      "Core Java, Advance Java, Spring Boot"
    ],
    education: {
      degree: "B.tech",
      branch: "Electrical & Communication Engineering (ECE)"
    },
    hobbies: [
      "Photography",
      "Reading tech blogs",
      "Building small web projects",
      "Travel & food"
    ],
    projects: [
  {
    title: "Portfolio Website",
    description: "Responsive portfolio built using HTML & CSS.",
    image: "https://cdn.pixabay.com/photo/2026/02/19/20/35/20-35-13-360_1280.png"
  },
  {
    title: "Echo cancellation syatem",
    description: "A simple Patch Antenna.",
    image: "https://cdn.pixabay.com/photo/2020/06/09/14/59/headphones-5278701_1280.jpg"
  },
  {
    title: "Bank Management System",
    description: "System to manage student information.",
    image: "https://media.istockphoto.com/id/2143222197/photo/businesses-use-smartphones-with-online-banking-digital-technology-mobile-banking-for-shopping.jpg?s=1024x1024&w=is&k=20&c=pBMcF44hVSu_nNXgwZnbkcgMNsZWaQZb7jWllve6vUE="
  }
],
    contact: {
      address: "Nilakntha Nagar, Bhubaneswar",
      phone: "+1 235 2355 98",
      email: "maishabishoyee933@gmail.com"
    }
  };
  return (
    <>
      <Navbar />
      <div id="home">
        <Home data={data.hero} />
      </div>
      <div id="about">
        <About data={data.about} skills={data.skills} education={data.education} hobbies={data.hobbies} />
      </div>
      <div id="projects">
        <Projects data={data.projects} />
      </div>
      <div id="contact">
        <Contact data={data.contact} />
      </div>
      <Footer name={data.footer.name}year={data.footer.year}socialLinks={data.footer.socialLinks}/>
    </>
  );
};
export default PortfolioHome;
