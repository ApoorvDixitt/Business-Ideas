import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import VideoSection from "./Video";
import CommunitySlider from "./Marquee";

let hlsImportPromise = null;

const getHls = async () => {
  if (!hlsImportPromise) {
    hlsImportPromise = import("hls.js")
      .then((mod) => mod.default || mod)
      .catch(() => null);
  }
  return hlsImportPromise;
};

const Testimonials = () => {
  const { pathname } = useLocation();
  const sliderRef = useRef(null);
  const [playingVideo, setPlayingVideo] = useState(null);
  const videoRefs = useRef({});
  const hlsInstancesRef = useRef({});

  useEffect(() => {
    return () => {
      Object.values(hlsInstancesRef.current).forEach((instance) => {
        try {
          instance?.destroy?.();
        } catch {
          // no-op
        }
      });
      hlsInstancesRef.current = {};
    };
  }, []);

  // Video testimonials from Testimonials component
  const videos = [
    {
      name: "Nathalie Ramanathansoa-frat",
      role: "Entrepreneur & executive advisor",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/thumbnail-1-0.png?v=1758041021781",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/thumbnail-1-0.png?v=1758041021781",
    },
    {
      name: "Neha Bapna",
      role: "Marketing Operation expert",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e50a8c57042d4ec064/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e50a8c57042d4ec064/thumbnail-1-0.png?v=1758041056214",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e50a8c57042d4ec064/thumbnail-1-0.png?v=1758041056214",
    },
    {
      name: "Caroline",
      role: "Entrepreneur",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Om Advani",
      role: "AI Driven Business Consultant",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e7a/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e7a/thumbnail-1-0.png?v=1770983866577",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "George Yohannan",
      role: "Senior Product Manager",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e70/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e70/thumbnail-1-0.png?v=1770984197301",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Pillar Lazzati",
      role: "Chief Marketing Officer",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa5146131/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa5146131/thumbnail-1-0.png?v=1770984309313",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Rajelakshmi Mohan",
      role: "Leader Customer Delivery",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa514612f/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa514612f/thumbnail-1-0.png?v=1770984354912",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Anant Gupta",
      role: "Engineer",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f25b37057513b5fbe3/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f25b37057513b5fbe3/thumbnail-1-0.png?v=1770984387797",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Vinod kumar",
      role: "Chief Strategy Officer",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f25b37057513b5fbcd/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f25b37057513b5fbcd/thumbnail-1-0.png?v=1770984418245",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Praveen",
      role: "Entrepreneur",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f25b37057513b5fbc9/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f25b37057513b5fbc9/thumbnail-1-0.png?v=1770984023495",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Anand Modi",
      role: "Customer Success Advocate",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e57/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e57/thumbnail-1-0.png?v=1770984218782",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Prathibha Ramaprasad",
      role: "Marketing Strategist & Growth Manager",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e5a/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2ea3f1b28845d0e5a/thumbnail-1-0.png?v=1770984507743",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Tamara Gordon",
      role: "Customer Success Manager",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa5146115/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa5146115/thumbnail-1-0.png?v=1770984297890",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Veeraj Bissoonauth ",
      role: "Management Consultant",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa5146113/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10f2010c771aa5146113/thumbnail-1-0.png?v=1770984085710",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Lutz Feldhege",
      role: "VP of Marketing",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10b2ea3f1b28845d0798/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10b2ea3f1b28845d0798/thumbnail-1-0.png?v=1770983972312",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
    {
      name: "Mihir Thakkar",
      role: "Entrepreneur",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10b2ea3f1b28845d079a/main.m3u8",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/698f10b2ea3f1b28845d079a/thumbnail-1-0.png?v=1770984442124",
      avatar:
        "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c8e519535c52efc46b0a/thumbnail-1-0.png?v=1758041093155",
    },
  ];

  const handleVideoPlay = async (videoId, videoUrl) => {
    // Pause any currently playing video
    Object.entries(videoRefs.current).forEach(([id, vid]) => {
      if (vid && !vid.paused) {
        vid.pause();
      }
      const existingHls = hlsInstancesRef.current[id];
      if (existingHls) {
        try {
          existingHls.destroy();
        } catch {
          // no-op
        }
        delete hlsInstancesRef.current[id];
      }
    });

    setPlayingVideo(videoId);

    const videoEl = videoRefs.current[videoId];
    if (videoEl) {
      const Hls = await getHls();
      if (Hls && Hls.isSupported()) {
        const hls = new Hls();
        hlsInstancesRef.current[videoId] = hls;
        hls.loadSource(videoUrl);
        hls.attachMedia(videoEl);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          videoEl.play();
        });
      } else if (videoEl.canPlayType("application/vnd.apple.mpegurl")) {
        // Safari native HLS
        videoEl.src = videoUrl;
        videoEl.play();
      }
    }
  };

  const scroll = (dir) => {
    const isMobile = window.innerWidth < 768;
    const scrollAmount = isMobile ? 220 : 280; // Card width (200px) + gap (20px) on mobile
    sliderRef.current?.scrollBy({
      left: dir === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="relative w-full bg-black text-white font-fira-sans"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.15)",
        borderBottom: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      {/* ================= RAIL OVERLAYS (Desktop only) ================= */}
      <div className="hidden md:block absolute top-0 bottom-0 left-[60px] lg:left-[80px] xl:left-[153px] w-px bg-white/15 z-40 pointer-events-none" />
      <div className="hidden md:block absolute top-0 bottom-0 right-[60px] lg:right-[80px] xl:right-[153px] w-px bg-white/15 z-40 pointer-events-none" />

      {/* ================= CONTAINER WITH SIDE BORDERS ================= */}
      <div
        className="gutter-x"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* ================= FRAMED CONTENT ================= */}
        <div className="relative z-20 px-4 md:px-[60px] pt-12 md:pt-16 pb-6 md:pb-10">
          <p className="text-xs md:text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase text-white/70 mb-2 md:mb-3">
            Hear it from them
          </p>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0 mb-6 md:mb-10">
            <div className="flex-1">
              <h2 className="text-[30px] md:text-[38px] leading-[120%] font-medium text-white mb-2">
                {pathname === "/" ? "Monday Morning. Different Person." : "Ambitious People love Outskill"}
              </h2>
              <p className="text-white/50 text-sm md:text-base">
                Real stories from professionals who took the leap.
              </p>
            </div>

            <div className="hidden md:flex gap-3">
              <button
                onClick={() => scroll("prev")}
                aria-label="Scroll testimonials left"
                className="w-10 h-10 border border-white/40 rounded flex items-center justify-center"
              >
                ←
              </button>
              <button
                onClick={() => scroll("next")}
                aria-label="Scroll testimonials right"
                className="w-10 h-10 bg-white text-black rounded flex items-center justify-center"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BREAKOUT SLIDER ONLY ================= */}
      <div
        className="relative z-50"
        style={{
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
        }}
      >
        <div
          ref={sliderRef}
          className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide pl-4 pr-4 md:pl-[120px] md:pr-[27px] lg:pl-[140px] lg:pr-[47px] xl:pl-[213px] xl:pr-[120px]"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Video Cards */}
          {videos.map((video, i) => {
            const videoId = `video-${i}`;
            const isPlaying = playingVideo === videoId;

            return (
              <div
                key={videoId}
                className="w-[200px] md:w-[240px] h-[340px] md:h-[404px] flex-shrink-0 rounded-[2px] overflow-hidden border border-[#D9D9D9]/40 relative group"
              >
                <video
                  ref={(el) => (videoRefs.current[videoId] = el)}
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    !isPlaying ? "grayscale group-hover:grayscale-0" : ""
                  }`}
                  controls={isPlaying}
                  preload="none"
                  poster={video.thumbnail}
                  onEnded={() => setPlayingVideo(null)}
                />

                {!isPlaying && (
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                    onClick={() => handleVideoPlay(videoId, video.videoUrl)}
                  >
                    <img
                      src="/homepage/osvideo.svg"
                      alt="Play icon"
                      className="w-10 h-10 hover:scale-110 transition-transform duration-200"
                    />
                  </div>
                )}

                {/* Name and Role Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 md:p-4">
                  <h3 className="text-white text-xs md:text-sm font-semibold">
                    {video.name}
                  </h3>
                  <p className="text-gray-400 text-[10px] md:text-xs">
                    {video.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= BACK TO FRAMED LAYOUT ================= */}
      <div
        className="gutter-x"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="relative z-20  pb-12 md:pb-20 space-y-12 md:space-y-24">
          <VideoSection />
          <CommunitySlider />
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
