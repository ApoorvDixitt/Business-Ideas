const VideoSection = () => {
    return (
      <div className="w-full py-10 pb-8 md:pb-0 md:pt-24 bg-[#121212]">
        {/* Main Container - 80% desktop, 90% mobile */}
        <div className="w-[90%] md:w-[80%] mx-auto">
          {/* Header */}
          <div className="mb-8">
            <p className="text-white text-base font-medium tracking-wider uppercase mb-2">
              Real people. Real learning.
            </p>
            <h1 className="text-white text-3xl md:text-[40px] font-medium font-mackinac leading-tight">
              Here&apos;s what our Alumni say about the Fellowship
            </h1>
          </div>
  
          {/* Video Container with Autoplay */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-[#ffffff]/60">
            <div className="relative w-full aspect-video">
              <iframe
                loading="lazy"
                title="Gumlet video player"
                src="https://play.gumlet.io/embed/691ab94bdf9720847e3b6314?background=false&autoplay=true&loop=true&disableControls=false"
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
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default VideoSection;
  