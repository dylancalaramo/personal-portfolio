import { useEffect, useState } from "react";
import "./Animations.css";
import { CircleUserRound, CodeXml, Menu, Send } from "lucide-react";
import { Link } from "react-scroll";
import ThemeButton from "./ThemeButton";
import { useScroll } from "../context/ScrollContext";
import { projectEntries } from "../data/projects.json";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const { scroll } = useScroll();

  useEffect(() => {
    const handleScrollTrigger = () => {
      setIsScrolled(scroll > 20 ? true : false);
    };

    window.addEventListener("scroll", handleScrollTrigger);
    return () => {
      window.removeEventListener("scroll", handleScrollTrigger);
    };
  }, [scroll]);

  // useEffect(() => {
  //   console.log(scroll);
  // }, [scroll]);
  return (
    <nav
      className={`w-[100%] h-fit z-1 sticky navbar-scroll-anim
      ${isScrolled ? "py-2 px-5 shadow-md" : "py-5 px-5"}`}
    >
      <div className="w-full max-w-7xl h-[100px] flex flex-row items-center justify-between m-auto px-0 sm:px-5 max-sm:px-5">
        <h1 className="text-3xl font-cal-sans cursor-pointer hover:text-blue-500">
          Dylan C
        </h1>

        {/*Button container*/}
        <div
          className=" md:flex flex-row gap-2 lg:gap-5 text-xl font-funnel-sans hidden
        [&>*]:flex [&>*]:flex-row [&>*]:items-center [&>*]:px-1.5
        [&>*]:hover:mt-[-5px] [&>*]:hover:text-blue-500 [&>*]:hover:bg-blue-50
        [&>*]:transition-[margin] [&>*]:duration-300 [&>*]:ease-in-out
        [&>*]:rounded-md [&>*]:cursor-pointer"
        >
          <Link to="about" smooth={true}>
            <CircleUserRound className="mr-[7.5px]" />
            <span>About</span>
          </Link>
          <Link
            to="projects"
            smooth={true}
            offset={-(projectEntries.length * 50)}
          >
            <CodeXml className="mr-[7.5px]" />
            <span>Projects</span>
          </Link>
          <Link to="contact" smooth={true}>
            <Send className="w-5 h-5 mr-[7.5px]" />
            <span>Contact Me</span>
          </Link>
        </div>
        {/*Navbar drawer for smaller screens*/}
        <div
          className="flex flex-row gap-2 items-center
        md:hidden font-funnel-sans"
        >
          {showDrawer ? (
            <div
              className="flex flex-col items-end w-[100px] px-2 
            [&>*]:hover:text-blue-500 [&>*]:transition-all [&>*]:duration-300 [&>*]:cursor-pointer"
            >
              <Link to="about" smooth="true">
                <span>About</span>
              </Link>
              <Link to="projects" smooth="true">
                <span>Projects</span>
              </Link>
              <Link to="contact" smooth="true">
                <span>Contact Me</span>
              </Link>
            </div>
          ) : null}
          <Menu
            className="w-12 h-12 border-1
        hover:text-blue-500 hover:bg-blue-100 hover:fill-blue-500
        rounded-xl p-2 transition-all duration-300"
            onClick={() => setShowDrawer((prev) => !prev)}
          ></Menu>
          <ThemeButton />
          <span className="sr-only">Menu</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
