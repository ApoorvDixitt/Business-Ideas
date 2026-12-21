import { useRef, useState } from "react";
import { stories } from "../../../../content/v4/stories";

const { items, icon, playLabel } = stories.videos;

let hlsImportPromise = null;
const getHls = async () => {
  if (!hlsImportPromise) {
    hlsImportPromise = import("hls.js")
      .then((mod) => mod.default || mod)
      .catch(() => null);
  }
  return hlsImportPromise;
};

function useDragScroll() {
  const ref = useRef(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const onMouseDown = (e) => {
    drag.current = { active: true, startX: e.pageX - ref.current.offsetLeft, scrollLeft: ref.current.scrollLeft, moved: false };
    ref.current.style.cursor = "grabbing";
    ref.current.style.userSelect = "none";
  };
  const onMouseUp = () => {
    drag.current.active = false;
    ref.current.style.cursor = "";
    ref.current.style.userSelect = "";
  };
  const onMouseMove = (e) => {
    if (!drag.current.active) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const diff = x - drag.current.startX;
    if (Math.abs(diff) > 4) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.scrollLeft - diff;
  };
  const wasDrag = () => drag.current.moved;

  return { ref, onMouseDown, onMouseUp, onMouseLeave: onMouseUp, onMouseMove, wasDrag };
}

function VideoCard({ v }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  const play = async () => {
    if (!v.videoUrl) return;
    const el = videoRef.current;
    if (!el) return;

    setPlaying(true);

    const Hls = await getHls();
    if (Hls && Hls.isSupported()) {
      if (hlsRef.current) hlsRef.current.destroy();
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(v.videoUrl);
      hls.attachMedia(el);
      hls.on(Hls.Events.MANIFEST_PARSED, () => el.play());
    } else if (el.canPlayType("application/vnd.apple.mpegurl")) {
      el.src = v.videoUrl;
      el.play();
    }
  };

  const stop = () => {
    if (hlsRef.current) { hlsRef.current.destroy(); hlsRef.current = null; }
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.src = ""; }
    setPlaying(false);
  };

  return (
    <div className="group relative flex h-[404px] w-[240px] shrink-0 flex-col items-start justify-end overflow-clip rounded-[12px] border border-white/30 bg-[#141517] p-4 text-left snap-start">
      {/* always-mounted video — ref is always ready */}
      <video
        ref={videoRef}
        className={`absolute inset-0 size-full object-cover ${playing ? "" : "hidden"}`}
        controls
        preload="none"
        onEnded={stop}
      />

      {/* thumbnail */}
      {v.thumbnail && !playing && (
        <img
          src={v.thumbnail}
          alt={`${v.name}, ${v.role}`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          // Newer thumbnails show the whole figure: zoom in on the face so they match the first 16.
          style={v.fade ? { transform: "scale(2.1)", transformOrigin: "50% 15%" } : undefined}
        />
      )}

      {/* gradient */}
      {!playing && (
        <span
          aria-hidden="true"
          className={
            v.fade
              ? /* new thumbnails have no dark fade of their own: this one matches the fade baked into the older images */
                "absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(to_top,#000_0%,#000_27%,rgba(0,0,0,0.88)_36%,rgba(0,0,0,0.75)_45%,rgba(0,0,0,0.65)_55%,rgba(0,0,0,0.45)_73%,rgba(0,0,0,0.2)_91%,transparent_100%)]"
              : "absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(to_top,rgba(0,0,0,0.85),transparent)]"
          }
        />
      )}

      {/* name / role */}
      {!playing && (
        <span className="relative flex flex-col gap-[2px]">
          <span className="text-[16px] leading-[125%] font-medium whitespace-nowrap text-white">{v.name}</span>
          <span className="min-h-[20px] w-[207px] text-[16px] leading-[125%] text-white/50">{v.role}</span>
        </span>
      )}

      {/* play button */}
      {!playing && (
        <button
          type="button"
          aria-label={playLabel(v.name)}
          onClick={play}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src={icon}
            alt=""
            width={28}
            height={28}
            loading="lazy"
            decoding="async"
            className="h-[27.72px] w-[27.541px] transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95"
          />
        </button>
      )}
    </div>
  );
}

export function VideosMobile() {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((v, i) => (
        <VideoCard key={i} v={v} />
      ))}
    </div>
  );
}

export function Videos() {
  const scroll = useDragScroll();
  return (
    <div
      ref={scroll.ref}
      onMouseDown={scroll.onMouseDown}
      onMouseUp={scroll.onMouseUp}
      onMouseLeave={scroll.onMouseLeave}
      onMouseMove={scroll.onMouseMove}
      className="flex gap-4 overflow-x-auto cursor-grab px-[72px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((v, i) => (
        <VideoCard key={i} v={v} />
      ))}
    </div>
  );
}
