import { useState, useEffect, useRef } from "react";

const GPTTestimonials = () => {
  const [videoUrl, setVideoUrl] = useState(null);
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  const testimonials = [
    {
      type: "video",
      name: "Ankur Sarkar",
      thumbnail: "https://go.outskill.com/vm1.png",
      videoUrl: "https://player.vimeo.com/video/1017077793?autoplay=1",
    },
    {
      type: "text",
      name: "Jayaasrinnivas Patri",
      text: "My day doesn't do without thanks to Outskill webinar attendance experience. I express desk gratitude to Mr V. and all experts who have presented the knowledge. I'm already bootstrapped and dived into refining my skills.",
    },
    {
      type: "video",
      name: "Parvinder Singh Sarin",
      thumbnail: "https://go.outskill.com/vm2.png",
      videoUrl: "https://player.vimeo.com/video/1017065723?autoplay=1",
    },
    {
      type: "text",
      name: "Simil Simon",
      text: "Thanks again everyone at Outskill Team and the whole community! You are such examples of commitment, joy, and dedication to help people believe that they can do what they couldn&apos;t do before!",
    },
    {
      type: "text",
      name: "Parmeet Singh Khanuja",
      text: "Great great great session! Actually enjoyed jumping into the world of AI. It was actually an eye-opening session! It was really a BOOM! Hat's off to Vaibhav & team!",
    },
    {
      type: "video",
      name: "Harish Prakash",
      thumbnail: "https://go.outskill.com/vm3.png",
      videoUrl: "https://player.vimeo.com/video/1017071709?autoplay=1",
    },
    {
      type: "text",
      name: "Nikhil Ratakonda",
      text: "Massive thanks to Prashanth, Phani, Vaibhav, Manish, PK, and the entire Outskill team for absolutely over-delivering in today's Gen AI Bootcamp session! The insights and value were next-level!",
    },
    {
      type: "video",
      name: "VR",
      thumbnail:
        "https://video.gumlet.io/625c467afd368ceff39e7175/69917afa717086bef814db46/thumbnail-1-0.png?v=1771141962311",
      videoUrl:
        "https://video.gumlet.io/625c467afd368ceff39e7175/69917afa717086bef814db46/main.m3u8",
    },
  ];

  const openVideo = (url) => setVideoUrl(url);
  const closeVideo = () => {
    // Clean up HLS instance if it exists
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    // Pause and reset video element
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = "";
    }
    setVideoUrl(null);
  };

  // Handle Gumlet HLS video playback
  useEffect(() => {
    if (!videoUrl || !videoUrl.includes('.m3u8')) return;

    const loadHLSVideo = async () => {
      if (!videoRef.current) return;

      try {
        const Hls = (await import("hls.js")).default;
        
        if (Hls.isSupported()) {
          // Clean up previous HLS instance
          if (hlsRef.current) {
            hlsRef.current.destroy();
          }
          
          const hls = new Hls();
          hlsRef.current = hls;
          hls.loadSource(videoUrl);
          hls.attachMedia(videoRef.current);
          
          hls.on(Hls.Events.MANIFEST_PARSED, () => {
            videoRef.current?.play();
          });
        } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
          // Safari native HLS support
          videoRef.current.src = videoUrl;
          videoRef.current.play();
        }
      } catch (error) {
        console.error("Error loading HLS video:", error);
      }
    };

    loadHLSVideo();

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [videoUrl]);

  const isGumletVideo = videoUrl && videoUrl.includes('.m3u8');

  return (
    <>
      <div
        className="w-full bg-[#08090A] font-fira-sans"
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.20)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* Container with left and right borders */}
        <div
          className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
          style={{
            borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
            borderRight: "1px solid rgba(255, 255, 255, 0.20)",
          }}
        >
          {/* Content with standard padding */}
          <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-16">
            {/* Heading Section */}
            <div className="mb-12 text-center">
              <p className="text-white text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-4">
                HEAR IT FROM THEM
              </p>
              <h2 className="text-white text-[30px] md:text-[38px] leading-[120%] font-medium">
                See what&apos;s possible here
              </h2>
            </div>

            {/* Testimonials Grid */}
            <div className="w-full">
              {[0, 4].map((startIndex) => (
                <div
                  key={startIndex}
                  className="w-full mb-6"
                >
                  {/* Desktop Grid */}
                  <div className="hidden md:grid md:grid-cols-4 gap-6">
                    {testimonials
                      .slice(startIndex, startIndex + 4)
                      .map((item, index) => (
                        <div
                          key={index}
                          className="w-full h-[450px] bg-[#1A1A1A] border border-white/10 rounded-[2px] overflow-hidden"
                        >
                          {item.type === "video" ? (
                            <div
                              className="relative w-full h-full cursor-pointer group border border-white/20"
                              onClick={() => openVideo(item.videoUrl)}
                            >
                              <img
                                src={item.thumbnail}
                                alt={item.name}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                                <button className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform">
                                  <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="text-black ml-1"
                                  >
                                    <path d="M8 5v14l11-7z" />
                                  </svg>
                                </button>
                              </div>
                              <p className="absolute bottom-2 left-2 text-white font-medium bg-black/70 px-3 py-1.5 rounded-[2px] text-sm">
                                {item.name}
                              </p>
                            </div>
                          ) : (
                            <div className="relative p-5 h-full flex flex-col justify-between border border-white/10 rounded-[2px]">
                              <img
                                src="https://go.outskill.com/link.svg"
                                alt="LinkedIn"
                                className="w-8 h-8 absolute top-0 right-0 opacity-60 rounded-[2px] invert grayscale"
                              />
                              <p className="text-white/80 text-[16px] md:text-[18px] leading-relaxed mt-2">
                                {item.text}
                              </p>
                              <p className="mt-4 font-medium text-white text-sm">
                                {item.name}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>

                  {/* Mobile Horizontal Scroll */}
                  <div className="md:hidden overflow-x-auto -mx-4 pl-4 pr-4 scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
                    <div className="flex gap-4 w-max">
                      {testimonials
                        .slice(startIndex, startIndex + 4)
                        .map((item, index) => (
                          <div
                            key={index}
                            className="w-[280px] h-[320px] bg-[#1A1A1A] border border-white/10 rounded-[2px] overflow-hidden flex-shrink-0"
                          >
                            {item.type === "video" ? (
                              <div
                                className="relative w-full h-full cursor-pointer group"
                                onClick={() => openVideo(item.videoUrl)}
                              >
                                <img
                                  src={item.thumbnail}
                                  alt={item.name}
                                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                                  <button className="bg-white/90 hover:bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform">
                                    <svg
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="currentColor"
                                      className="text-black ml-1"
                                    >
                                      <path d="M8 5v14l11-7z" />
                                    </svg>
                                  </button>
                                </div>
                                <p className="absolute bottom-2 left-2 text-white font-medium bg-black/70 px-3 py-1.5 rounded-[2px] text-sm">
                                  {item.name}
                                </p>
                              </div>
                            ) : (
                              <div className="relative p-4 h-full flex flex-col justify-between border border-white/10 rounded-[2px]">
                                <img
                                  src="https://go.outskill.com/link.svg"
                                  alt="LinkedIn"
                                  className="w-8 h-8 absolute top-0 right-0 opacity-60 rounded-[2px] invert grayscale"
                                />
                                <p className="text-white/80 text-sm leading-relaxed mt-2">
                                  {item.text}
                                </p>
                                <p className="mt-4 font-medium text-white text-sm">
                                  {item.name}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video Popup */}
      {videoUrl && (
        <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4"
          onClick={closeVideo}
        >
          <div
            className="relative w-full max-w-3xl bg-[#08090A] p-4 rounded-[2px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-2 -right-2 bg-white text-black w-8 h-8 rounded-[2px] flex items-center justify-center text-xl font-bold hover:bg-gray-200 transition-colors z-10"
              onClick={closeVideo}
            >
              &times;
            </button>
            {isGumletVideo ? (
              <video
                ref={videoRef}
                controls
                className="w-full h-[450px] rounded-[2px]"
                style={{ backgroundColor: "#000" }}
              />
            ) : (
              <iframe
                src={videoUrl}
                width="100%"
                height="450"
                frameBorder="0"
                allow="autoplay; fullscreen"
                className="rounded-[2px]"
              ></iframe>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default GPTTestimonials;
