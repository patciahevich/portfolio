import { useRef } from "react";
import PHOTOS from "../data/portfolio";

const GAP = 20;
const INITIAL_SHIFT = 3.5;

function Portfolio() {
  const speed = 4.5;
  const fullWidth =
    PHOTOS.reduce((acc, item) => (acc += item.width), 0) + GAP * PHOTOS.length;
  const initialPosition = fullWidth / INITIAL_SHIFT;

  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const directionRef = useRef<"r" | "l" | null>(null);
  const positionRef = useRef(initialPosition);

  function moveSlider() {
    const container = containerRef.current;
    const slider = sliderRef.current;

    if (!container || !slider) return;

    const maxTranslate = fullWidth - container.offsetWidth;

    if (directionRef.current === "r") {
      positionRef.current = Math.min(positionRef.current + speed, maxTranslate);
    }

    if (directionRef.current === "l") {
      positionRef.current = Math.max(positionRef.current - speed, 0);
    }

    slider.style.transform = `translateX(-${positionRef.current}px)`;

    animationRef.current = requestAnimationFrame(moveSlider);
  }

  function handleMouseEnter() {
    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(moveSlider);
    }
  }

  function handleMouseLeave() {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }

  function moveRight() {
    directionRef.current = "r";
    handleMouseEnter();
  }

  function moveLeft() {
    directionRef.current = "l";
    handleMouseEnter();
  }

  return (
    <section id="portfolio" className="bg-black h-228.5 text-white py-15 px-5">
      <h2 className="uppercase font-oswald text-[32px]/[40px]">my portfolio</h2>
      <p className="w-90 mt-3.5">
        Every shoot is a story. Here you’ll find portraits, love stories, family
        sessions, and more.
      </p>
      <div className="relative  overflow-hidden " ref={containerRef}>
        <div
          className="mt-10 w-fit flex gap-5"
          ref={sliderRef}
          style={{ transform: `translateX(-${initialPosition}px)` }}
        >
          {PHOTOS.map((item) => {
            const { id, width, height, marginTop } = item;

            return (
              <div
                key={id}
                className="bg-cover shrink-0"
                style={{
                  width,
                  height,
                  marginTop,
                  backgroundImage: `url(/portfolio${id}.png)`,
                }}
              />
            );
          })}
        </div>
        <div className="absolute top-0 left-0  w-full h-full flex justify-between">
          <div
            className="w-1/3 h-full bg-accent/10"
            onMouseEnter={moveLeft}
            onMouseLeave={handleMouseLeave}
          />{" "}
          <div
            className="w-1/3 h-full bg-accent/10"
            onMouseEnter={moveRight}
            onMouseLeave={handleMouseLeave}
          />
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
