import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ReactPlayer from "react-player";
import { Boxes } from "lucide-react";
import { iconMap } from "../components/About";
import { useScroll } from "../context/ScrollContext";
import { type ProjectEntryType } from "../components/Projects";
import { FaGithubSquare } from "react-icons/fa";
import { IoMdPlay } from "react-icons/io";

const ProjectEntry = ({
  thumbnail,
  video,
  projectName,
  techstack,
  primaryDescription,
  secondaryDescription,
  githubLink,
  demoLink,
}: ProjectEntryType) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const { scroll } = useScroll();
  const videoPlayerRef = useRef<HTMLVideoElement>(null);
  const projectDisplayRef = useRef<HTMLElement>(null);

  const projectDisplayPosition = useMemo(() => {
    if (projectDisplayRef.current) {
      const pageSize = document.body.getBoundingClientRect();
      const position = projectDisplayRef.current.getBoundingClientRect();
      // console.log(position.top - pageSize.top);
      return position.top - pageSize.top - 800;
    } else {
      return 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectDisplayRef.current]);

  useEffect(() => {
    if (projectDisplayRef.current && scroll > projectDisplayPosition) {
      setIsScrolled(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scroll]);

  const handleResetVideo = useCallback(() => {
    // console.log(videoPlayerRef.current instanceof HTMLVideoElement);
    if (
      videoPlayerRef.current &&
      videoPlayerRef.current instanceof HTMLVideoElement
    ) {
      videoPlayerRef.current.currentTime = 0;
    }
  }, [videoPlayerRef]);

  return (
    <section
      className={`w-full h-165 flex flex-col transition-all duration-300 ease-in card-alt gap-2 p-1
        ${isScrolled ? "opacity-100" : "opacity-0"}`}
      ref={projectDisplayRef}
    >
      {/*Project title */}
      <h2 className="text-left font-cal-sans md:text-[25px] text-[20px]">
        {projectName}
      </h2>

      <div className="h-fit flex flex-col [&.*]:rounded-md md:gap-4 gap-2">
        {/*Project image/video container*/}
        <div
          className={`${isHovered ? "scale-[1.025]" : "scale-[1.0]"}
            border-2 rounded-md relative shadow-[0px_4px_5px_0px] shadow-sky-500 transition-scale duration-300 ease
            max-h-120 w-full`}
        >
          {/*Project image */}
          <img
            src={thumbnail}
            className={`${isHovered ? "opacity-0" : "opacity-100"}
          w-full h-full absolute transition-[opacity] ease duration-300
          rounded-md`}
          />
          {/*Project title */}
          <ReactPlayer
            ref={videoPlayerRef}
            src={video}
            width="100%"
            height="100%"
            className={`object-fill`}
            playing={isHovered ? true : false}
            loop={true}
            muted={true}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handleResetVideo();
            }}
          ></ReactPlayer>
        </div>
      </div>
      {/*Project tech-stack container*/}
      <div
        className="h-fit w-fit flex flex-row items-center justify-center flex-wrap mx-auto mt-2
        **:w-10 **:h-10 max-sm:**:w-8.5 max-sm:**:h-8.5 **:rounded-md gap-2 text-[0px]"
      >
        {/*Techstack icon */}
        <span title="Tech-stack">
          <Boxes
            className={`transition-all duration-300 ease-in relative p-1 rounded-md border-1 hidden md:block
                ${
                  isScrolled ? "bottom-0 opacity-100" : "-bottom-10 opacity-0"
                }`}
          />
        </span>
        {[
          techstack.map((tech, index) => (
            <div
              className={`transition-all h-fit duration-300 ease-in relative delay-${
                index * 50 + 50
              }
                  ${
                    isScrolled ? "bottom-0 opacity-100" : "-bottom-10 opacity-0"
                  }`}
              key={tech}
            >
              {iconMap[tech]}
            </div>
          )),
        ]}
      </div>

      {/*project description */}
      <div className="w-full h-full flex flex-col text-[15px] text-left indent-4 gap-2">
        <span>{primaryDescription}</span>
        {secondaryDescription && <span>{secondaryDescription}</span>}
      </div>

      {/*Project buttons */}
      <div
        className="flex flex-row text-[17.5px] gap-x-5 w-fit items-center justify-around mt-auto font-cal-sans 
            [&>*]:flex [&>*]:items-center [&>*]:justify-start [&>*]:p-1.5 
            [&>*]:transition-background [&>*]:duration-300 [&>*]:ease-in-out
            [&>*]:rounded-md [&>*]:cursor-pointer [&>*]:shadow-blue-700 [&>*]:shadow-[0px_3px_0px_0px] [&>*]:bg-blue-400
            [&>*]:w-20 [&>*]:text-white"
      >
        <a href={githubLink} target="_blank">
          <FaGithubSquare />
          <span className="ml-2">Code</span>
        </a>
        {demoLink && (
          <a href={demoLink} target="_blank">
            <IoMdPlay />
            <span className="ml-1">Try it</span>
          </a>
        )}
      </div>
    </section>
  );
};

export default ProjectEntry;
