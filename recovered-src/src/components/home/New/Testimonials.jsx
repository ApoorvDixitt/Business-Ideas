import { useRef, useEffect, useState } from "react";
import Hls from "hls.js";

const engineeringVideos = {
  video1: {
    videoUrl:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699bf0e471f7bf393a504f25/main.m3u8",
    avatar: "/aief/aief-1.webp",
    thumbnail:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699bf0e471f7bf393a504f25/thumbnail-1-0.png?v=1771827630075",
    name: "Amrit Pal Singh",
    designation: "Software Developer",
  },
  video2: {
    embedUrl:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699befc126981d8913905dd3/main.m3u8",
    avatar: "/aief/aief-3.webp",
    thumbnail:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699befc126981d8913905dd3/thumbnail-1-0.png?v=1771827472510",
    name: "Shubham Agarwal",
    designation: "Software Engineer",
  },
  video3: {
    embedUrl:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699befc157a7b7f9b05c3af8/main.m3u8",
    avatar: "/aief/aief-2.webp",
    thumbnail:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699befc157a7b7f9b05c3af8/thumbnail-1-0.png?v=1771827339636",
    name: "Jyothis David",
    designation: "Head of Data Engineering",
  },
  video4: {
    embedUrl:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699bf14671f7bf393a5058e9/main.m3u8",
    avatar: "/aief/aief-4.webp",
    thumbnail:
      "https://video.gumlet.io/625c467afd368ceff39e7175/699bf14671f7bf393a5058e9/thumbnail-1-0.png?v=1771827678512",
    name: "Pritam",
    designation: "Software Engineer",
  },
};

const TestimonialsSection = () => {
  const videoRefs = useRef({});
  const hasAutoPlayed = useRef(false);
  const [currentSlug, setCurrentSlug] = useState("");

  useEffect(() => {
    const pathname = window.location.pathname;
    const slug = pathname.split("/").pop() || "";
    setCurrentSlug(slug);
  }, []);

  const isEngineeringFellowship = currentSlug === "6-month-ai-engineering-fellowship";

  useEffect(() => {
    const videoId = "col1-0";
    const videoEl = videoRefs.current[videoId];
    const isEngFellowship = currentSlug === "6-month-ai-engineering-fellowship";
    const videoUrl = isEngFellowship
      ? engineeringVideos.video1.videoUrl
      : "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/main.m3u8";

    if (videoEl && videoUrl && videoUrl !== "PLACEHOLDER_VIDEO_URL_1") {
      hasAutoPlayed.current = false;
      
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(videoUrl);
        hls.attachMedia(videoEl);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          videoEl.play().catch(() => {});
        });
        hasAutoPlayed.current = true;
      } else if (videoEl.canPlayType("application/vnd.apple.mpegurl")) {
        videoEl.src = videoUrl;
        videoEl.play().catch(() => {});
        hasAutoPlayed.current = true;
      }
    }
  }, [currentSlug]);

  const testimonials = {
    column1: [
      {
        type: "video",
        name: isEngineeringFellowship
          ? engineeringVideos.video1.name
          : "Nathalie Ramanathansoa-frat",
        designation: isEngineeringFellowship
          ? engineeringVideos.video1.designation
          : "Entrepreneur & executive advisor",
        videoUrl: isEngineeringFellowship
          ? engineeringVideos.video1.videoUrl
          : "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/main.m3u8",
        avatar: isEngineeringFellowship
          ? engineeringVideos.video1.avatar
          : "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/thumbnail-1-0.png?v=1758041021781",
        thumbnail: isEngineeringFellowship
          ? engineeringVideos.video1.thumbnail
          : "https://video.gumlet.io/625c467afd368ceff39e7175/68a6c89319535c52efc46796/thumbnail-1-0.png?v=1758041021781",
      },
      {
        type: "text",
        name: "Chetan Sharma",
        designation: "AI Enthusiast",
        text: "Team Outskill for the Generative AI Mastermind. It helped me open up to AI as tool for everyday life. Also thanks for all the resources that you've provided, so that we can continue to explore and learn more. Thank you so much.",
        avatar: "/aigf/oslink.svg",
        socialIcon: "linkedin",
      },
      {
        type: "text",
        name: "Kamal Kanagat",
        designation: "Professional",
        text: "This has been a phenomenal session. Thank you so much for sharing all the information and knowledge. It was indeed an eye opener. Immensely Useful. Thanks a ton.",
        avatar: "/path-to-avatar3.jpg",
      },
      {
        type: "text",
        name: "Jyoti Sunit Shukla",
        designation: "Non-Tech Professional",
        text: "Thank you for sharing this knowledge. You guys are doing fantastic job. Being non techie I still got to learn how to prepare PPT, how to get prepared for interview and how to create blog and posts :)",
        avatar: "/aigf/oslink.svg",
        socialIcon: "linkedin",
      },
      {
        type: "text",
        name: "Twinkle Soni",
        designation: "Learner",
        text: "Thank you. The last two days have been incredible and today towards the end the things did become overwhelming. The sessions were great and quite valuable.",
        avatar: "/path-to-avatar5.jpg",
      },
    ],
    column2: [
      {
        type: "text",
        name: "Ashwath BM",
        designation: "Growth Enthusiast",
        text: "Immense gratitude to the Outskill team, phenomenal mentors, and the powerhouse community for an electrifying Generative AI Mastermind journey! The past 3 days have been a whirlwind of insights, innovation, and unmatched energy. This is just the beginning—let's stay connected and build the future together!",
        avatar: "/path-to-avatar6.jpg",
      },
      {
        type: "text",
        name: "Yasmin Niazi",
        designation: "AI Explorer",
        text: "I had a fantastic experience at the two-day AI Mastermind event. It was an incredible opportunity to learn, connect, and explore the future of AI. I truly appreciated the generosity of knowledge and insights shared by Om, Uttam, Vaibhav, and Michele, making the sessions both engaging and impactful. Looking forward to applying what I've learned and continuing this journey in AI!",
        avatar: "/path-to-avatar7.jpg",
        socialIcon: "twitter",
      },
      {
        type: "video",
        name: isEngineeringFellowship
          ? engineeringVideos.video2.name
          : "Tamara Gordan",
        designation: isEngineeringFellowship
          ? engineeringVideos.video2.designation
          : "Custmomer Success Manager",
        embedUrl: isEngineeringFellowship
          ? engineeringVideos.video2.embedUrl
          : "https://play.gumlet.io/embed/691c100815bb3da862923ec7?background=true&autoplay=true&loop=true&disableControls=false",
        avatar: isEngineeringFellowship
          ? engineeringVideos.video2.avatar
          : "https://s3.ap-south-1.amazonaws.com/assets.growthschool.io/tamaranew.webp",
      },
      {
        type: "text",
        name: "Shashank Aeligala",
        designation: "AI Learner",
        text: "Thank you Outskill team. I've learnt a lot in these 2 days and looking forward to learn more about AI this year!",
        avatar: "/path-to-avatar9.jpg",
      },
    ],
    column3: [
      {
        type: "video",
        name: isEngineeringFellowship
          ? engineeringVideos.video3.name
          : "Parimala Marpaka",
        designation: isEngineeringFellowship
          ? engineeringVideos.video3.designation
          : "Senior Healthcare Consultant",
        embedUrl: isEngineeringFellowship
          ? engineeringVideos.video3.embedUrl
          : "https://play.gumlet.io/embed/691c0e7915bb3da862922524?background=true&autoplay=true&loop=true&disableControls=false",
        avatar: isEngineeringFellowship
          ? engineeringVideos.video3.avatar
          : "https://s3.ap-south-1.amazonaws.com/assets.growthschool.io/parimala.webp",
      },
      {
        type: "text",
        name: "Jay",
        designation: "Weekend Learner",
        text: "Hello Outskill team Thank you guys for a fantastic 1+2 days. This was a weekend very well spent with great learning. Appreciate the effort, the intensity, the seamless delivery and the way you guys engaged. Blessings & thank you",
        avatar: "/path-to-avatar12.jpg",
      },
      {
        type: "text",
        name: "Subhashini Nachimuthu",
        designation: "Beginner",
        text: "Thank you, divij. It was really very insightful. Especially for a beginner like me, helped me a lot to understand the basics of AI & prompting techniques! I'm sure i will use this to enhance my performance at work!",
        avatar: "/path-to-avatar13.jpg",
        socialIcon: "linkedin",
      },
      {
        type: "video",
        name: isEngineeringFellowship
          ? engineeringVideos.video4.name
          : "Pilllar Lazzati",
        designation: isEngineeringFellowship
          ? engineeringVideos.video4.designation
          : "CMO, Dalai Group",
        embedUrl: isEngineeringFellowship
          ? engineeringVideos.video4.embedUrl
          : "https://play.gumlet.io/embed/691c101f15bb3da862924086?background=true&autoplay=true&loop=true&disableControls=false",
        avatar: isEngineeringFellowship
          ? engineeringVideos.video4.avatar
          : "https://s3.ap-south-1.amazonaws.com/assets.growthschool.io/pilar_outskill.jpeg",
      },
    ],
  };

  const renderSocialIcon = (socialIcon) => {
    if (socialIcon === "linkedin") {
      return (
        <div className="absolute top-0 right-0">
          <img src="/oslink.svg" alt="LinkedIn" className="w-[42px] h-[42px]" />
        </div>
      );
    }
    if (socialIcon === "twitter") {
      return (
        <div className="absolute top-0 right-0">
          <img src="/ostweet.svg" alt="Twitter" className="w-[42px] h-[42px]" />
        </div>
      );
    }
    return null;
  };
  const renderTestimonialCard = (testimonial, index, column) => {
    if (testimonial.type === "video") {
      const videoId = `${column}-${index}`;

      // If embedUrl exists, render iframe (autoplay embeds)
      if (testimonial.embedUrl) {
        return (
          <div
            key={videoId}
            className="relative rounded-xl border border-[#666666] overflow-hidden w-full"
            style={{ height: "400px" }}
          >
            <iframe
              loading="lazy"
              title="Gumlet video player"
              src={testimonial.embedUrl}
              className="absolute top-0 left-0 w-full h-full"
              style={{
                border: "none",
              }}
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen;"
              allowFullScreen
            />

            {/* Name + avatar overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 flex items-center gap-3 pointer-events-none z-10">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover grayscale"
              />
              <div>
                <h4 className="text-white font-semibold">{testimonial.name}</h4>
                <p className="text-gray-400 text-sm">
                  {testimonial.designation}
                </p>
              </div>
            </div>
          </div>
        );
      }

      // Original HLS video with autoplay
      return (
        <div
          key={videoId}
          className="relative rounded-xl border border-[#666666] overflow-hidden"
          style={{ height: "400px" }}
        >
          <video
            ref={(el) => {
              if (el) {
                videoRefs.current[videoId] = el;
              }
            }}
            className="w-full h-full object-cover transition duration-300"
            controls
            preload="auto"
            poster={testimonial.thumbnail}
            autoPlay
            muted
            loop
            playsInline
          />

          {/* Name + avatar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 flex items-center gap-3">
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-10 h-10 rounded-full object-cover grayscale"
            />
            <div>
              <h4 className="text-white font-semibold">{testimonial.name}</h4>
              <p className="text-gray-400 text-sm">{testimonial.designation}</p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        key={index}
        className="rounded-2xl border border-[#666666] p-6 relative"
      >
        {renderSocialIcon(testimonial.socialIcon)}
        <div className="mb-4">
          <h4 className="text-white font-semibold">{testimonial.name}</h4>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          {testimonial.text}
        </p>
      </div>
    );
  };

  return (
    <div className="w-full py-16 bg-[#121212]">
      <div className="w-[90%] md:w-[80%] mx-auto">
        <div className="mb-4 sm:mb-0">
          <p className="text-sm sm:text-base font-medium text-white uppercase tracking-wide mb-2">
            Hear it From Them
          </p>
          <h2 className="text-[24px] sm:text-[42px] font-medium text-white md:mb-4 font-mackinac flex items-center">
            Ambitious people{" "}
            <span>
              <img
                src="/homepage/osh.svg"
                alt="heart"
                className="w-[50px] h-[50px] md:h-[80px] md:w-[80px]"
              />
            </span>{" "}
            Outskill
          </h2>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-6 relative">
          <div className="space-y-6">
            {testimonials.column1.map((testimonial, index) =>
              renderTestimonialCard(testimonial, index, "col1"),
            )}
          </div>

          <div className="space-y-6">
            {testimonials.column2.map((testimonial, index) =>
              renderTestimonialCard(testimonial, index, "col2"),
            )}
          </div>

          <div className="space-y-6">
            {testimonials.column3.map((testimonial, index) =>
              renderTestimonialCard(testimonial, index, "col3"),
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-[200px] md:h-[400px] bg-gradient-to-t from-[#121212] to-transparent pointer-events-none"></div>
        </div>

        <div className="md:hidden space-y-6">
          {[
            ...testimonials.column1,
            ...testimonials.column2,
            ...testimonials.column3,
          ]
            .slice(0, 6)
            .map((testimonial, index) =>
              renderTestimonialCard(testimonial, index, "mobile"),
            )}
        </div>

        <div className="flex justify-center mt-12">
          <button
            className="border border-gray-600 text-white px-8 py-3 rounded-lg hover:bg-black transition-colors"
            onClick={() => (window.location.href = "https://shoutout.io/mm/")}
          >
            See more
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
