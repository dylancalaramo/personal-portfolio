import { useEffect, useMemo, useRef, useState } from "react";
import { Element } from "react-scroll";
import SectionHeader from "../ui/SectionHeader";
import { useScroll } from "../context/ScrollContext";
import ProjectEntry from "../ui/ProjectEntry";
import { projectEntries } from "../data/projects.json";

export interface ProjectEntryType {
  thumbnail: string;
  video: string;
  projectName: string;
  techstack: string[];
  primaryDescription: string;
  secondaryDescription?: string;
  githubLink: string;
  demoLink?: string;
}

const Projects = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const { scroll } = useScroll();
  const projectSectionRef = useRef<HTMLElement>(null);
  const projectSectionPosition = useMemo(() => {
    if (projectSectionRef.current) {
      const pageSize = document.body.getBoundingClientRect();
      const position = projectSectionRef.current.getBoundingClientRect();
      // console.log(position.top - pageSize.top);
      return position.top - pageSize.top - 700;
    } else {
      return 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectSectionRef.current]);

  useEffect(() => {
    if (projectSectionRef.current && scroll > projectSectionPosition) {
      setIsScrolled(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scroll]);

  // useEffect(() => {
  //   const handleScrollTrigger = (elementPos: number) => {
  //     if (!isScrolled && handleScrollTriggerDetection(elementPos, scroll))
  //       setIsScrolled(true);
  //   };

  //   if (projectSectionRef.current) {
  //     const rect = projectSectionRef.current.getBoundingClientRect();
  //     window.addEventListener("scroll", () => handleScrollTrigger(rect.top));
  //     return () => {
  //       window.removeEventListener("scroll", () =>
  //         handleScrollTrigger(rect.top)
  //       );
  //     };
  //   }
  //   // console.log(scroll);
  // }, [handleScrollTriggerDetection, isScrolled, scroll]);

  return (
    <Element name="projects">
      <section
        className={`h-fit min-h-screen w-full max-w-7xl flex flex-col justify-center mx-auto md:p-2 p-4`}
        ref={projectSectionRef}
      >
        <header className="flex flex-col md:w-[50%] w-full md:ml-auto md:text-right text-center">
          <SectionHeader isScrolled={isScrolled} headerText="Projects" />
          <span className="text-xl mt-5">
            Here's a few projects under my belt
          </span>
        </header>
        <div className="w-full mt-5 md:grid md:grid-cols-[repeat(2,50%)] md:gap-10 md:p-2 p-4 flex flex-col gap-4 mx-auto place-content-end place-items-end">
          {[
            projectEntries.map((project: ProjectEntryType) => (
              <ProjectEntry
                thumbnail={project.thumbnail}
                video={project.video}
                projectName={project.projectName}
                techstack={project.techstack}
                primaryDescription={project.primaryDescription}
                secondaryDescription={project.secondaryDescription}
                githubLink={project.githubLink}
                demoLink={project.demoLink}
                key={project.projectName}
              />
            )),
          ]}
        </div>
      </section>
    </Element>
  );
};

export default Projects;
