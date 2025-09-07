import { useTheme } from "../context/ThemeContext";

interface SectionHeaderType {
  isScrolled: boolean;
  headerText: string;
  textDirection?: string;
}

const SectionHeader = ({
  isScrolled,
  headerText,
  textDirection,
}: SectionHeaderType) => {
  const { theme } = useTheme();

  return (
    <header
      className={`flex flex-col gap-2 w-full
      } ${theme === "light" ? "text-blue-950" : "text-sky-300"}`}
    >
      <h2
        className={`
              ${isScrolled ? "tracking-wide" : "tracking-tighter"}
              text-5xl px-3 md:${
                textDirection === "left" ? "mr-auto ml-0" : "ml-auto"
              } primary-text transition duration-300`}
      >
        {headerText}
      </h2>
      <hr
        className={`
              ${isScrolled ? "md:w-120 w-[80%]" : "w-50"} 
              md:${textDirection === "left" ? "mr-auto ml-0" : "ml-auto mr-0"} 
              border-b-2 transition-[width] duration-300 ease-in-out "bg-sky-300"`}
      />
    </header>
  );
};

export default SectionHeader;
