"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ProjectGalleryImage } from "./projectDetails";

type ProjectImageCarouselProps = {
  images: ProjectGalleryImage[];
  name: string;
  id: number;
};

const getImageSource = (image: ProjectGalleryImage) =>
  typeof image.src === "string" ? image.src : image.src.src;

const ProjectImageCarousel = ({
  images,
  name,
  id,
}: ProjectImageCarouselProps) => {
  const [availableImages, setAvailableImages] = useState(images);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [autoplayReset, setAutoplayReset] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setAvailableImages(images);
    setActiveIndex(0);
  }, [images]);

  useEffect(() => {
    setActiveIndex((index) => Math.min(index, Math.max(availableImages.length - 1, 0)));
  }, [availableImages.length]);

  useEffect(() => {
    if (availableImages.length < 2 || paused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % availableImages.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [availableImages.length, paused, prefersReducedMotion, autoplayReset]);

  useEffect(() => {
    availableImages.forEach((image) => {
      const preload = new window.Image();
      preload.src = getImageSource(image);
    });
  }, [availableImages]);

  const move = useCallback(
    (step: number) => {
      if (availableImages.length < 2) return;
      setDirection(step);
      setActiveIndex(
        (index) =>
          (index + step + availableImages.length) % availableImages.length,
      );
      setAutoplayReset((prev) => prev + 1);
    },
    [availableImages.length],
  );

  const goToImage = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activeIndex) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(nextIndex);
      setAutoplayReset((prev) => prev + 1);
    },
    [activeIndex],
  );

  const removeUnavailableImage = useCallback((failedSource: string) => {
    setAvailableImages((current) =>
      current.filter((image) => getImageSource(image) !== failedSource),
    );
  }, []);

  const activeImage = availableImages[activeIndex];

  if (!activeImage) return null;

  return (
    <section
      aria-label={`${name} image gallery`}
      aria-roledescription="carousel"
      className={`group absolute z-[1] ${
        images.length > 1
          ? name === "RAFTA"
            ? "bottom-5 w-[calc(100%-32px)] sm:bottom-6 sm:w-[82%] md:bottom-6 md:w-[68%] lg:bottom-5 lg:w-[46%] xl:w-[50%] xl:max-w-[600px]"
            : "bottom-5 w-[calc(100%-32px)] sm:bottom-6 sm:w-[82%] md:bottom-6 md:w-[68%] lg:bottom-5 lg:w-[52%] xl:w-[54%] xl:max-w-[660px]"
          : "bottom-4 w-[calc(100%-32px)] sm:w-[82%] md:w-[68%] lg:w-[55%] lg:bottom-4"
      } ${id % 2 === 0 ? (name === "RAFTA" ? "right-4 sm:right-6 md:right-8 lg:right-12 xl:right-16" : "right-4 sm:right-5 md:right-6 lg:right-8") : "left-4 sm:left-5 md:left-6 lg:left-8"}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }
      }}
      onPointerEnter={() => {
        setInteracting(true);
        setHovered(true);
      }}
      onPointerLeave={() => {
        setInteracting(false);
        setHovered(false);
        setTilt({ x: 0, y: 0 });
        setSpotlight({ x: 50, y: 50 });
      }}
      onPointerMove={(event) => {
        if (prefersReducedMotion) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        setSpotlight({ x: x * 100, y: y * 100 });
        setTilt({ x: (0.5 - y) * 3.5, y: (x - 0.5) * 3.5 });
      }}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? { rotateX: 0, rotateY: 0, scale: 1 }
            : { rotateX: tilt.x, rotateY: tilt.y, scale: hovered ? 1.012 : 1 }
        }
        transition={{ type: "spring", stiffness: 180, damping: 22, mass: 0.7 }}
        style={{ transformPerspective: 900, transformOrigin: "center" }}
        className="relative aspect-[16/10] overflow-hidden rounded-tl-2xl border border-white/10 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.32)]"
      >
        <motion.div
          key={getImageSource(activeImage)}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * 30, scale: 0.985 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src={getImageSource(activeImage)}
            alt={activeImage.alt}
            className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 object-contain transition-transform duration-700 ease-out group-hover:scale-[1.018]"
            onError={() => removeUnavailableImage(getImageSource(activeImage))}
            draggable={false}
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(185,228,201,0.16), transparent 24%)`,
          }}
        />

        {availableImages.length > 1 && (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#090c11]/55 to-transparent" />

            <div className="absolute right-3 top-3 rounded-md bg-[#0E1016]/75 px-2 py-1 text-[9px] font-semibold tabular-nums text-[#e4ded7]/80 backdrop-blur-sm sm:right-4 sm:top-4 sm:text-[10px]">
              {String(activeIndex + 1).padStart(2, "0")}/{String(availableImages.length).padStart(2, "0")}
            </div>

            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous project image"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0E1016]/80 text-[#e4ded7] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[#b9e4c9]/60 hover:bg-[#0E1016] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9e4c9] sm:left-4 sm:h-10 sm:w-10"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next project image"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#b9e4c9] text-[#11151d] shadow-lg transition-all hover:scale-105 hover:bg-[#d2efdc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95 sm:right-4 sm:h-10 sm:w-10"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </motion.div>

      <motion.div
        key={`caption-${getImageSource(activeImage)}`}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-3 left-3 max-w-[72%] rounded-lg border border-white/10 bg-[#0E1016]/80 px-3 py-2 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4"
      >
        <p className="text-[9px] font-bold leading-4 uppercase tracking-[0.12em] text-white sm:text-[10px]">
          {activeImage.label}
        </p>
      </motion.div>
    </section>
  );
};

export default ProjectImageCarousel;
