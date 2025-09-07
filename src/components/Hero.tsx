import { useTheme } from "../context/ThemeContext";
import "../ui/Animations.css";

function Hero() {
  const { theme } = useTheme();
  return (
    <section className="w-[90%] max-w-7xl h-screen flex flex-col items-center justify-center mx-auto transition-all -mt-[15vh]">
      <span className="sr-only">
        My name is Dylan Calaramo, and I am a web developer for hire
      </span>
      <div
        className={`h-100 w-full flex items-center justify-center relative primary-text
        `}
      >
        <h1 className="hero-anim-hi lg:text-[100px] text-[80px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          Hi
        </h1>
        <div
          className="hero-anim-desc w-fit gap-10 lg:p-30 p-20 flex lg:flex-row flex-col items-center 
        md:text-left sm:text-center max-sm:text-center"
        >
          <img
            className={`min-w-70 min-h-70 rounded-2xl shadow-[0px_4px_10px_0px] shadow-sky-500
              ${theme === "light" ? "border-black" : "border-white"}
            `}
          ></img>
          <section className="flex flex-col leading-none gap-2">
            <h1
              className={`lg:text-[50px] text-[40px] ${
                theme === "light" ? "text-black" : "text-white"
              }`}
            >
              My name is Dylan Calaramo
            </h1>
            <h2 className={`lg:text-[30px] text-[20px] secondary-text`}>
              A web-dev for hire
            </h2>
          </section>
        </div>
      </div>
    </section>
  );
}

export default Hero;
