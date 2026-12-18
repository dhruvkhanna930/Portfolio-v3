import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import Image from "next/image";
import AnimatedBody from "../animations/AnimatedBody";
import { motion } from "framer-motion";
import ProjectImageCarousel from "./ProjectImageCarousel";
import type { ProjectProps } from "./projectDetails";

const ProjectCard = ({
  id,
  name,
  description,
  technologies,
  github,
  demo,
  image,
  imageWidth,
  imageHeight,
  gallery,
  available,
  status,
}: ProjectProps) => (
  <motion.div
    style={{ backgroundColor: "#212531", position: "relative" }}
    className={`relative z-10 w-full overflow-hidden rounded-3xl bg-center ring-1 ring-white/[0.04] transition-[box-shadow,border-radius] duration-500 hover:shadow-[0_28px_90px_rgba(0,0,0,0.28)] ${
      gallery && gallery.length > 1
          ? "h-[620px] sm:h-[650px] md:h-[680px] lg:h-[700px] xl:h-[500px]"
        : "h-[550px] sm:h-[700px] md:h-[650px] lg:h-[500px]"
    }`}
    initial="initial"
    animate="animate"
    whileHover={{ y: -4, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
  >
    {gallery?.length ? (
      <ProjectImageCarousel images={gallery} name={name} id={id} />
    ) : (
      <Image
        src={image}
        alt={`${name} project preview`}
        width={typeof image === "string" ? imageWidth ?? 1200 : image.width}
        height={typeof image === "string" ? imageHeight ?? 760 : image.height}
        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 60vw, 55vw"
        className={`absolute -bottom-2 z-[1] w-[70%] object-contain sm:w-[85%] md:w-[60%] lg:max-w-[55%] ${
          id % 2 === 0 ? "right-0" : "left-0"
        }`}
      />
    )}

    <div
      className={`absolute z-10 flex items-center justify-center gap-3 text-[#0E1016] sm:gap-4 ${
        id % 2 === 0
          ? "left-6 top-7 sm:left-0 sm:top-0 sm:ml-8 lg:ml-14"
          : "right-6 top-7 sm:right-0 sm:top-0 sm:mr-8 lg:mr-14"
      } sm:mt-6 lg:mt-10`}
    >
      {available && github && (
        <Link
          href={github}
          target="_blank"
          rel="noreferrer"
          className="rounded-full"
          aria-label={`Open ${name} GitHub repository`}
        >
          <FontAwesomeIcon
            icon={faGithub}
            className="w-[16px] rounded-full bg-white p-3 text-[16px] transition-colors hover:bg-[#b9e4c9] sm:w-[20px] sm:p-5 sm:text-[20px] md:w-[25px] md:text-[24px] lg:w-[30px] lg:text-[28px]"
          />
        </Link>
      )}
      {available && demo && (
        <Link
          href={demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${name} live demo`}
        >
          <FontAwesomeIcon
            icon={faLink}
            className="w-[20px] rounded-full bg-white p-5 text-[20px] transition-colors hover:bg-[#b9e4c9] md:w-[25px] md:text-[24px] lg:w-[30px] lg:text-[28px]"
          />
        </Link>
      )}
      {!available && (
        <span className="rounded-xl bg-white px-4 py-2 text-[14px] font-semibold text-[#11151d] sm:px-5 sm:py-3">
          Coming soon
        </span>
      )}
    </div>

    <div
      className={`absolute top-20 z-10 mb-10 w-[90%] max-w-[500px] sm:top-24 md:mb-16 md:top-32 lg:mb-14 ${
        id % 2 === 0
          ? "left-10 md:mr-12 lg:top-52 lg:ml-4"
          : "right-0 ml-10 md:ml-0 lg:top-60 lg:mr-4"
      } text-white`}
    >
      {status && (
        <span className="mb-3 inline-flex rounded-full border border-[#b9e4c9]/30 bg-[#b9e4c9]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#b9e4c9]">
          {status}
        </span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-full break-words text-[40px] leading-none text-white md:text-[44px] lg:text-[48px]"
      >
        {name}
      </motion.h2>
      <AnimatedBody
        text={description}
        className="mt-3 w-[90%] max-w-[457px] text-[14px] leading-relaxed font-semibold text-[#95979D] sm:mt-4 sm:text-[16px]"
      />
      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#e4ded7]/85 md:text-[12px]"
          >
            {technology}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

export default ProjectCard;
