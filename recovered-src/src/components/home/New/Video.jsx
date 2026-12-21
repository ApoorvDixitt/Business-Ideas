import { useState } from 'react';

const VideoSection = () => {
  const [showIframe, setShowIframe] = useState(false);

  const handlePlayClick = () => {
    setShowIframe(true);
  };

  return (
    <div className="w-full py-6 font-fira-sans px-4 md:px-[60px] pt-16 ">
      {/* Main Container - 80% desktop, 90% mobile */}
      <div className="w-[100%] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[16px] tracking-[1.75px] leading-[160%] font-normal text-white uppercase mb-2">
            Real people. Real learning.
          </p>
          <h1 className="text-[30px] md:text-[38px] leading-[120%] font-medium text-white mb-4">
            Here’s a Sneak Peek at Our Offline Immersion Experience
          </h1>
        </div>

        {/* Video Container */}
        <div
          className="relative w-full  overflow-hidden rounded-[2px] border border-white/30"
          style={{ border: "1px solid rgba(255, 255, 255, 0.20)" }}
        >
          {!showIframe ? (
            // Poster Image with Play Button - No video loaded yet
            <div className="relative w-full aspect-video bg-black">
              {/* Poster Image */}
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/videothumb.webp"
                alt="Video thumbnail"
                className="w-full h-full object-cover"
                loading="lazy"
              />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button
                  onClick={handlePlayClick}
                  className="w-20 h-20 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200 focus:outline-none"
                  aria-label="Play video"
                >
                  <img
                    src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osvideo.svg"
                    alt="video play icon"
                    className="w-12 h-12"
                  />
                </button>
              </div>
            </div>
          ) : (
            // Gumlet iframe - Only loads after play button is clicked
            <div className="relative w-full aspect-video">
              <iframe
                loading="lazy"
                title="Gumlet video player"
                src="https://play.gumlet.io/embed/691ab94bdf9720847e3b6314?background=false&autoplay=true&loop=false&disableControls=false"
                className="w-full h-full border-none"
                style={{
                  border: "none",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: "100%",
                }}
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen;"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoSection;

// import { useState, useRef, useEffect } from "react";
// import Hls from "hls.js";

// const VideoSection = () => {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const videoRef = useRef(null);

//   const hlsUrl =
//     "https://video.gumlet.io/625c467afd368ceff39e7175/68c99312d32bbf54d8634f19/main.m3u8";
//   const dashUrl =
//     "https://video.gumlet.io/625c467afd368ceff39e7175/68c99312d32bbf54d8634f19/main.mpd";

//   useEffect(() => {
//     if (videoRef.current) {
//       if (Hls.isSupported()) {
//         const hls = new Hls();
//         hls.loadSource(hlsUrl);
//         hls.attachMedia(videoRef.current);
//       } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
//         // Safari native support
//         videoRef.current.src = hlsUrl;
//       } else {
//         // fallback to dash if needed
//         videoRef.current.src = dashUrl;
//       }
//     }
//   }, []);

//   const handlePlayClick = () => {
//     if (videoRef.current) {
//       videoRef.current.play();
//       setIsPlaying(true);
//     }
//   };

//   const handleVideoClick = () => {
//     if (videoRef.current) {
//       if (videoRef.current.paused) {
//         videoRef.current.play();
//         setIsPlaying(true);
//       } else {
//         videoRef.current.pause();
//         setIsPlaying(false);
//       }
//     }
//   };

//   return (
//     <div className="w-full py-10 pb-8 md:pb-0 md:pt-24 bg-[#121212]">
//       <div className="w-[90%] md:w-[80%] mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <p className="text-white text-base font-medium tracking-wider uppercase mb-2">
//             Real people. Real learning.
//           </p>
//           <h1 className="text-white text-3xl md:text-[40px] font-medium font-mackinac leading-tight">
//             Here&apos;s a Sneak Peek at Our Offline Immersion Experience
//           </h1>
//         </div>

//         {/* Video Container */}
//         <div className="relative w-full rounded-2xl overflow-hidden border border-[#ffffff]/60">
//           <video
//             ref={videoRef}
//             className="w-full h-auto aspect-video object-cover cursor-pointer"
//             onClick={handleVideoClick}
//             onPlay={() => setIsPlaying(true)}
//             onPause={() => setIsPlaying(false)}
//             controls={isPlaying}
//             preload="none"
//             poster="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/videothumb.webp"
//           />

//           {/* Play Button Overlay */}
//           {!isPlaying && (
//             <div className="absolute inset-0 flex items-center justify-center bg-black/20">
//               <button
//                 onClick={handlePlayClick}
//                 className="w-20 h-20 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200 focus:outline-none"
//                 aria-label="Play video"
//               >
//                 <img
//                   src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osvideo.svg"
//                   alt="video play icon"
//                 />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VideoSection;
