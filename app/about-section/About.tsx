import SongCarousel from "./SongCarousel";
import "../animations/animate.css";
import AnimatedBody from "../animations/AnimatedBody";
import AnimatedTitle from "../animations/AnimatedTitle";
import { IconCloudDemo } from "./Cloud";

const About = () => {
  return (
    <section
      className="relative z-10 w-full items-center justify-center overflow-hidden bg-[#0E1016] bg-cover bg-center pt-16 pb-36 md:pt-20 md:pb-44 lg:pt-20 lg:pb-56"
      id="about"
    >
      <div className="mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]">
        <AnimatedTitle
          text={
            "I BUILD SYSTEMS THAT TURN COMPLEX PROBLEMS INTO USEFUL SOFTWARE."
          }
          className={
            "mb-10 text-left text-[40px] font-bold leading-[0.9em] tracking-tighter text-[#e4ded7] sm:text-[45px] md:mb-16 md:text-[60px] lg:text-[80px]"
          }
          wordSpace={"mr-[14px]"}
          charSpace={"mr-[0.001em]"}
        />

        <div className="mx-auto flex w-[100%] flex-col lg:max-w-[1200px] lg:flex-row lg:gap-20">
          <div className="mb-10 flex w-[100%] flex-col gap-4 text-[18px] font-medium  leading-relaxed tracking-wide text-[#e4ded7] md:mb-16 md:gap-6 md:text-[20px] md:leading-relaxed lg:mb-16  lg:max-w-[90%] lg:text-[24px] ">
            <AnimatedBody
              text={
                "I’m a Technology Analyst at Morgan Stanley and studied Computer Science at ABV-IIITM (IIIT Gwalior). I’m interested in backend engineering, data systems, and applied AI."
              }
            />
            <AnimatedBody
              text={
                "My Morgan Stanley roles have included Technology Summer Analyst Intern in 2025, Technology Spring Intern in 2026, and my current Technology Analyst role. During the 2025 internship, I worked on risk-workflow automation, PII-compliant data pipelines, and batch processing."
              }
            />
            <AnimatedBody
              text={
                "Outside work, I’m building Investrix, an investment analytics platform, and RAFTA, a research framework for studying security weaknesses and defenses in RAG systems."
              }
            />
            <AnimatedBody
              text={
                "Before Morgan Stanley, I worked with Finexos and New Stance on web products, Python automation, APIs, and analytics. I’ve also mentored 500+ students through CodeDesk and was a HackHub finalist."
              }
            />
          </div>
            
          <div className="mb-0 flex w-[100%] flex-col gap-4 text-[18px] font-normal leading-relaxed tracking-wide text-[#e4ded7]/80 sm:mb-32 md:mb-00 md:gap-6 md:text-[16px] md:leading-normal lg:mt-0 lg:mb-0 lg:max-w-[30%] lg:text-[18px]">
          <div className="mt-[-20px]"><IconCloudDemo /></div>
          
            <div className="flex flex-col gap-1 md:gap-1 mt-[-2rem]">
              <AnimatedTitle
                text={"Languages & Frameworks"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={
                  "Python, Django, Flask, FastAPI, React, TypeScript, Java, C/C++, SQL"
                }
              />
            </div>
            <div className="flex flex-col gap-1">
              <AnimatedTitle
                text={"Databases & Tools"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={
                  "PostgreSQL, SQLAlchemy, Redis, Docker, NGINX, Selenium, Kafka, FAISS, Git, Postman"
                }
              />
            </div>
           
            {/* <div className="flex flex-col gap-3">
              <AnimatedTitle
                text={"Design Tools"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={
                  "Figma, Framer, FigJam, Adobe XD, ProtoPie, Adobe Photoshop, UX Research, UI Design, Prototyping."
                }
              />
            </div> */}

          </div>
        </div>
        <div className="mt-20 flex flex-col md:-mt-6 lg:mt-28">
          {/* <div className="mb-6 w-full h-4"></div> */}
          <SongCarousel />
          <AnimatedBody
            text="A few songs I can recommend if you're looking for some fresh tunes :)"
            className="absolute bottom-10 right-0 left-0 mx-auto w-[90%] text-center text-[14px] font-semibold uppercase text-[#e4ded7] sm:w-[500px] md:bottom-12 md:w-[550px] md:text-[16px] "
          />
        </div>
      </div>
    </section>
  );
};

export default About;
