import { motion } from "framer-motion";
import { ExperienceProps } from "./experienceDetails";

const ExperienceEntry = ({
  company,
  role,
  dates,
  summary,
  highlights,
  accent,
  index,
  current,
  showCompany,
  isLast,
}: ExperienceProps & { index: number; showCompany: boolean; isLast: boolean }) => (
  <motion.li
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    className="group relative"
  >
    {!isLast && (
      <span
        aria-hidden="true"
        className="absolute bottom-[-43px] left-[5.5px] top-[43px] w-px"
        style={{ background: `linear-gradient(to bottom, ${accent}80, rgba(228, 222, 215, 0.1))` }}
      />
    )}
    <motion.span
      aria-hidden="true"
      className="absolute left-0 top-[37px] z-10 h-3 w-3 origin-center rounded-full border-2 border-[#0E1016] transition-transform duration-300 group-hover:scale-125"
      style={{ backgroundColor: accent, boxShadow: `0 0 0 4px #0E1016, 0 0 16px ${accent}70` }}
    />

    <div className={`relative ml-8 py-7 sm:ml-9 sm:py-8 ${isLast ? "" : "border-b border-[#e4ded7]/10"}`}>
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
          style={{ backgroundColor: accent }}
        />
      )}

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-6">
        <div>
          {showCompany && (
            <p className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: accent }}>
              {company}
            </p>
          )}
          <h3 className={`${showCompany ? "mt-2" : ""} text-[21px] font-semibold leading-tight text-[#e4ded7] transition-colors duration-300 group-hover:text-white sm:text-[25px]`}>
            {role}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:justify-end md:pt-1">
          <time className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#95979D] sm:text-[13px]">
            {dates}
          </time>
          {current && (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b9e4c9]/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#b9e4c9]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#b9e4c9]" />
              Current
            </span>
          )}
        </div>
      </div>

      <p className="mt-4 max-w-[680px] text-[14px] leading-relaxed text-[#e4ded7]/75 sm:text-[15px]">
        {summary}
      </p>
      {highlights.length > 0 && (
        <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2 text-[13px] leading-relaxed text-[#95979D]">
              <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
              {highlight}
            </li>
          ))}
        </ul>
      )}
    </div>
  </motion.li>
);

export default ExperienceEntry;
