import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Element } from "react-scroll";
import { useScroll } from "../context/ScrollContext";
import { useTheme } from "../context/ThemeContext";
import {
  DiCss3,
  DiHtml5,
  DiJsBadge,
  DiNodejsSmall,
  DiPostgresql,
  DiReact,
} from "react-icons/di";
import { Boxes } from "lucide-react";
import { RiTailwindCssFill, RiSupabaseFill } from "react-icons/ri";
import { IoLogoVercel } from "react-icons/io5";
import SectionHeader from "../ui/SectionHeader";

type iconMapType = {
  [key: string]: ReactNode;
};

// eslint-disable-next-line react-refresh/only-export-components
export const iconMap: iconMapType = {
  reactJs: (
    <>
      <DiReact
        className="fill-[rgb(0,216,255)] bg-black
             p-1 rounded-md  w-fit h-full aspect-square"
        title="ReactJS"
      />
      <span>React</span>
    </>
  ),
  postgres: (
    <>
      <DiPostgresql
        className="bg-blue-700 fill-white
             p-1 rounded-md w-fit h-full aspect-square"
        title="PostgreSQL"
      />
      <span>Postgres</span>
    </>
  ),
  tailwind: (
    <>
      <RiTailwindCssFill
        className="fill-[rgb(57,189,247)] bg-black
             p-1 rounded-md w-fit h-full aspect-square"
        title="TailwindCSS"
      />
      <span>Tailwind</span>
    </>
  ),
  supabase: (
    <>
      <RiSupabaseFill
        className="fill-[rgb(62,207,142)] bg-black
             p-1 rounded-md w-fit h-full aspect-square"
        title="Supabase"
      />
      <span>Supabase</span>
    </>
  ),
  vercel: (
    <>
      <IoLogoVercel
        className="fill-white bg-black fill-[rgb(62,207,142)] bg-black
             p-1 rounded-md w-fit h-full aspect-square"
        title="Vercel"
      />
      <span>Vercel</span>
    </>
  ),
  html: (
    <>
      <DiHtml5
        className="bg-[rgb(255,55,0)] fill-white p-1
             p-1 rounded-md w-fit h-full aspect-square"
        title="HTML5"
      />
      <span>HTML5</span>
    </>
  ),
  nodeJS: (
    <>
      <DiNodejsSmall
        className="bg-[rgb(92,140,41)] fill-white  p-1
             p-1 rounded-md w-fit h-full aspect-square"
        title="NodeJS"
      />
      <span>NodeJS</span>
    </>
  ),
  css: (
    <>
      <DiCss3
        className="bg-[rgb(0,51,255)] fill-white p-1
             p-1 rounded-md w-fit h-full aspect-square"
        title="NodeJS"
      />
      <span>CSS3</span>
    </>
  ),
  js: (
    <>
      <DiJsBadge
        className="fill-[rgb(255,255,0)] bg-black p-1
             p-1 w-fit h-full aspect-square"
        title="Javascript"
      />
      <span>Javascript</span>
    </>
  ),
};

const experienceIconArray = [
  "reactJs",
  "postgres",
  "tailwind",
  "supabase",
  "vercel",
  "html",
  "nodeJS",
  "css",
  "js",
];

const About = () => {
  const { scroll } = useScroll();
  const { theme } = useTheme();
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const aboutSectionRef = useRef<HTMLDivElement>(null);

  const aboutSectionPosition = useMemo(() => {
    if (aboutSectionRef.current) {
      const pageSize = document.body.getBoundingClientRect();
      const position = aboutSectionRef.current.getBoundingClientRect();

      return position.top - pageSize.top - 400;
    } else {
      return 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aboutSectionRef.current]);

  useEffect(() => {
    if (aboutSectionRef.current && scroll > aboutSectionPosition) {
      setIsScrolled(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scroll]);

  return (
    <Element name="about">
      <section
        className={`
          min-h-screen h-fit w-full max-w-7xl md:grid md:grid-cols-[repeat(2,1fr)] md:gap-x-5 mx-auto md:p-2 p-4
          flex flex-col items-center justify-center`}
        ref={aboutSectionRef}
        id="about"
      >
        <div className={`flex flex-col h-full w-full justify-center`}>
          <header className="">
            <SectionHeader
              isScrolled={isScrolled}
              headerText="About Me"
              textDirection="left"
            />
          </header>
          <article
            className={`flex flex-col gap-2 indent-10 leading-8 text-xl mt-5
            ${theme === "light" ? "[&>*]:text-black" : "[&>*]:text-white"}`}
          >
            <div>
              Hello, my name is Dylan Calaramo. I am a passionate web developer
              and an even more passionate learner. My main focus is developing
              web applications with an emphasis on responsiveness and cleanly
              designed UI/UX.
            </div>
            <div>
              I'm more experienced towards frontend development, with React
              being my JS Framework of choice. But I'm currently learning NodeJS
              and PostgreSQL to learn backend development and to broaden my
              horizons.
            </div>
          </article>
        </div>
        <article
          className={`w-[80%] h-[50%] min-h-fit m-auto flex flex-col items-center justify-center gap-5 card transition-all duration-300 ease-in 
            ${isScrolled ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex flex-col items-center gap-2">
            <Boxes />
            <h2
              className={`text-xl font-cal-sans text-4 pr-4 transition-all text-center relative duration-300 delay-100 ${
                isScrolled ? "left-0 opacity-100" : "-left-10 opacity-0"
              }`}
            >
              Experienced with the following
            </h2>
          </div>

          <div
            className={`w-fit h-fit flex flex-row flex-wrap gap-5 justify-center`}
          >
            {experienceIconArray.map((icon) => (
              <div
                key={icon}
                className={`flex flex-col transition-all relative duration-400 delay-150 w-20 h-20 items-center ${
                  isScrolled ? "bottom-0 opacity-100" : "-bottom-10 opacity-0"
                }`}
              >
                {iconMap[icon]}
              </div>
            ))}

            {/* 
            <DiJsBadge
              className={`
              ${isScrolled ? "bottom-0 opacity-100" : "-bottom-10 opacity-0"}
            transition-all relative duration-400 delay-250
            `}
            /> */}

            {/* <DiHtml5
              className={`${
                isScrolled ? "bottom-0 opacity-100" : "-bottom-10 opacity-0"
              }
            transition-bottom relative duration-400 delay-350 bg-[rgb(255,55,0)] fill-white`}
            />
            */}
          </div>
        </article>
      </section>
    </Element>
  );
};

export default About;
