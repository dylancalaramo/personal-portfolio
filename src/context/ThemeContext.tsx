import { createContext, useContext, useState, type ReactNode } from "react";

interface ThemeContextType {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<string>("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div
        className={`[&>*]:shadow-sky-500 
          [&_.primary-text]:font-cal-sans 
          [&_.secondary-text]:font-funnel-sans 
          [&_.card]:shadow-[0px_3px_15px_0px]
          [&_.card]:font-cal-sans
          [&_.card]:transition
          [&_.card]:duration-300
          [&_.card]:ease-in
          [&_.card]:rounded-3xl
          [&_.card]:p-5
          [&_.card-alt]:shadow-[0px_3px_10px_0px]
          [&_.card-alt]:transition
          [&_.card-alt]:duration-300
          [&_.card-alt]:ease-in
          [&_.card-alt]:rounded-md
          [&_.card-alt]:p-5
          ${
            theme === "light"
              ? `[&>*]:text-black bg-white [&_.secondary-text]:text-gray-700 [&>*]:border-black 
              [&_.alt-theme]:bg-gray-50 
              [&_.card]:bg-sky-300 [&_.card]:text-blue-950 [&_.card]:shadow-sky-700
              [&_.card-alt]:bg-blue-950 [&_.card-alt]:text-white [&_.card-alt]:shadow-blue-400`
              : `[&>*]:text-white bg-black [&_.primary-text]:text-sky-300 [&>*]:border-sky-500 
              [&_.card]:bg-[#0260E3] [&_.card]:text-sky-300 [&_.card]:shadow-purple-700
              [&_.card-alt]:bg-blue-950 [&_.card-alt]:text-sky-300 [&_.card-alt]:shadow-purple-500`
          }`} /* Default theme styling */
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context)
    throw new Error("useTheme must be used within the theme context provider");
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export { ThemeContextProvider, useTheme };
