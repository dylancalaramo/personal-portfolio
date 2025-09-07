import { useEffect } from "react";
import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Navbar from "./ui/Navbar";
import ThemeButton from "./ui/ThemeButton";

function App() {
  //scroll to top on start or page refresh

  useEffect(() => {
    window.onbeforeunload = () => {
      window.scrollTo(0, 0);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <div className="flex flex-col">
        <About />
        <Projects />
        <Contact />
        <div className="hidden md:block fixed bottom-10 right-10">
          <ThemeButton />
        </div>
      </div>
    </>
  );
}

export default App;
