import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function ThemeButton() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      className="rounded-xl border-1 p-2 w-12 h-12 flex items-center justify-center hover:bg-blue-100 hover:[&>*]:fill-blue-500"
      onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
    >
      {theme === "light" ? <Sun></Sun> : <Moon></Moon>}
      <span className="sr-only">Change theme</span>
    </button>
  );
}

export default ThemeButton;
