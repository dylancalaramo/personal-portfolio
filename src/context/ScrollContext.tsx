import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { type ReactNode } from "react";

interface ScrollContextType {
  scroll: number;
  handleScrollTriggerDetection: (
    arg0: number,
    arg1: number,
    arg2?: number
  ) => boolean;
  //   setScroll: React.Dispatch<React.SetStateAction<number>>;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

const ScrollContextProvider = ({ children }: { children: ReactNode }) => {
  const [scroll, setScroll] = useState<number>(0);

  const handleScroll = useCallback(() => {
    setScroll(window.scrollY);
  }, []);

  const handleScrollTriggerDetection = useCallback(
    (elementYPosition: number, scroll: number, offset: number = 0) => {
      return scroll > elementYPosition + 300 - offset ? true : false;
    },
    []
  );

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  //   useEffect(() => {
  //     console.log(scroll);
  //   }, [scroll]);
  return (
    <ScrollContext.Provider value={{ scroll, handleScrollTriggerDetection }}>
      {children}
    </ScrollContext.Provider>
  );
};

const useScroll = () => {
  const context = useContext(ScrollContext);
  if (!context)
    throw new Error(
      "Scroll context must be used within the scroll context provider"
    );
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export { ScrollContextProvider, useScroll };
