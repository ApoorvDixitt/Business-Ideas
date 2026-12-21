import { useRef, useState, useEffect } from "react";
import PropTypes from "prop-types";

const LEARNER_VAIBHAV = [
  ...Array.from({ length: 19 }, (_, i) => `/images/v4/testimonials/learner/${i + 1}.webp`),
  ...Array.from({ length: 12 }, (_, i) => `/images/v4/testimonials/vaibhav/${i + 1}.webp`),
];
const OLD = Array.from({ length: 20 }, (_, i) => `/images/v4/testimonials/old/${i + 1}.webp`);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickImages() {
  const lv = shuffle(LEARNER_VAIBHAV).slice(0, 18);
  const old = shuffle(OLD).slice(0, 7);
  return shuffle([...lv, ...old]);
}

const ImageBox = ({ src }) => (
  <img
    src={src}
    alt="Community learning moment"
    className="w-full h-full object-cover rounded-[2px] border border-white/30"
    loading="lazy"
  />
);

ImageBox.propTypes = {
  src: PropTypes.string.isRequired,
};

/* Column layouts */
const ColumnA = ({ i, images }) => (
  <div className="flex flex-col gap-3 md:gap-6 w-[160px] md:w-[260px] flex-shrink-0">
    <div className="h-[240px] md:h-[400px]">
      <ImageBox src={images[i % images.length]} />
    </div>
    <div className="h-[110px] md:h-[180px]">
      <ImageBox src={images[(i + 1) % images.length]} />
    </div>
  </div>
);

ColumnA.propTypes = { i: PropTypes.number.isRequired, images: PropTypes.array.isRequired };

const ColumnB = ({ i, images }) => (
  <div className="flex flex-col gap-3 md:gap-6 w-[160px] md:w-[260px] flex-shrink-0">
    <div className="h-[110px] md:h-[180px]">
      <ImageBox src={images[i % images.length]} />
    </div>
    <div className="h-[240px] md:h-[400px]">
      <ImageBox src={images[(i + 1) % images.length]} />
    </div>
  </div>
);

ColumnB.propTypes = { i: PropTypes.number.isRequired, images: PropTypes.array.isRequired };

const ColumnC = ({ i, images }) => (
  <div className="flex flex-col gap-3 md:gap-6 w-[200px] md:w-[380px] flex-shrink-0">
    <div className="h-[240px] md:h-[400px]">
      <ImageBox src={images[i % images.length]} />
    </div>
    <div className="h-[110px] md:h-[180px]">
      <ImageBox src={images[(i + 1) % images.length]} />
    </div>
  </div>
);

ColumnC.propTypes = { i: PropTypes.number.isRequired, images: PropTypes.array.isRequired };

// One set of columns = 6 image slots; render 5 sets per copy = 30 slots, wraps 25 images
const SETS = 5;

const TrackCopy = ({ images, offset = 0 }) => (
  <>
    {Array.from({ length: SETS }).map((_, idx) => {
      const base = (offset + idx * 6) % images.length;
      return (
        <div key={idx} className="flex gap-3 md:gap-6 flex-shrink-0">
          <ColumnA i={base} images={images} />
          <ColumnB i={(base + 2) % images.length} images={images} />
          <ColumnC i={(base + 4) % images.length} images={images} />
        </div>
      );
    })}
  </>
);

TrackCopy.propTypes = {
  images: PropTypes.array.isRequired,
  offset: PropTypes.number,
};

const CommunitySlider = () => {
  const trackRef = useRef(null);
  const raf = useRef(null);
  const pos = useRef(0);
  const halfWidth = useRef(0);
  const drag = useRef({ active: false, startX: 0, startPos: 0 });
  const paused = useRef(false);
  const [images] = useState(() => pickImages());

  // Auto-scroll marquee loop
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const SPEED = 0.6; // px per frame

    const measure = () => {
      halfWidth.current = el.scrollWidth / 2;
    };
    measure();

    const tick = () => {
      if (!paused.current) {
        pos.current += SPEED;
        if (pos.current >= halfWidth.current) pos.current -= halfWidth.current;
        el.style.transform = `translateX(${-pos.current}px)`;
      }
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const onMouseDown = (e) => {
    paused.current = true;
    drag.current = { active: true, startX: e.pageX, startPos: pos.current };
    if (trackRef.current) {
      trackRef.current.style.transition = "none";
      trackRef.current.parentElement.style.cursor = "grabbing";
    }
  };

  const onMouseMove = (e) => {
    if (!drag.current.active) return;
    const delta = e.pageX - drag.current.startX;
    pos.current = drag.current.startPos - delta;
    // wrap
    if (pos.current < 0) pos.current += halfWidth.current;
    if (pos.current >= halfWidth.current) pos.current -= halfWidth.current;
    if (trackRef.current) trackRef.current.style.transform = `translateX(${-pos.current}px)`;
  };

  const onMouseUp = () => {
    drag.current.active = false;
    paused.current = false;
    if (trackRef.current) trackRef.current.parentElement.style.cursor = "grab";
  };

  return (
    <div className="w-full bg-black text-white overflow-hidden pb-6 font-fira-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 px-4 md:px-[60px]">
        <div>
          <p className="uppercase text-white/60 mb-4 text-[16px] tracking-[1.75px] leading-[160%] font-normal">
            Dive into our community
          </p>
          <h2 className="text-[30px] md:text-[38px] leading-[120%] font-medium mb-5">
            Learn Online, Connect Offline
          </h2>
          <p className="text-white/50 max-w-xl">
            Engage with other learners, alumni, and mentors and attend community
            sessions to learn from each other in our curated community.
          </p>
        </div>
      </div>

      {/* Marquee track */}
      <div
        className="overflow-hidden"
        style={{ cursor: "grab" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <div
          ref={trackRef}
          className="flex gap-3 md:gap-6 pl-4 md:pl-[60px] will-change-transform"
          style={{ width: "max-content" }}
        >
          {/* Two identical copies for seamless loop */}
          <TrackCopy images={images} offset={0} />
          <TrackCopy images={images} offset={0} />
        </div>
      </div>
    </div>
  );
};


export default CommunitySlider;
