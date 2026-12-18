import AnimatedBody from "../animations/AnimatedBody";
import AnimatedWords2 from "../animations/AnimatedWords2";
import { monaSans } from "../fonts/monaSans";
import ExperienceEntry from "./ExperienceEntry";
import { experienceDetails } from "./experienceDetails";

const Experience = () => (
  <section
    id="experience"
    className="relative z-10 w-full overflow-hidden bg-[#0E1016] py-20 text-[#e4ded7] md:py-28"
  >
    <div className="mx-auto grid w-[90%] max-w-[1250px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div className="h-fit lg:sticky lg:top-28">
        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
          Career / 2024—Now
        </p>
        <AnimatedWords2
          title="Experience"
          style={`flex max-w-[520px] flex-col items-start text-left ${monaSans.className} text-[clamp(54px,8vw,112px)] font-extrabold uppercase leading-[0.86em]`}
        />
        <AnimatedBody
          text="From backend engineering and financial technology to applied AI research."
          className="mt-7 max-w-[390px] text-[14px] font-semibold uppercase leading-relaxed text-[#e4ded7]/75 sm:text-[15px]"
        />
        <div className="mt-10 hidden items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#95979D] lg:flex">
          <span className="h-px w-10 bg-[#8db8ff]" />
          Selected roles
        </div>
      </div>

      <ol className="relative ml-2 sm:ml-3">
        {experienceDetails.map((experience, index) => (
          <ExperienceEntry
            key={`${experience.company}-${experience.role}`}
            {...experience}
            index={index}
            isLast={index === experienceDetails.length - 1}
            showCompany={index === 0 || experienceDetails[index - 1].company !== experience.company}
          />
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
