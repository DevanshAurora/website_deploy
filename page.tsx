import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Achievment from "../components/Achievments";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Achievment />
     
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}