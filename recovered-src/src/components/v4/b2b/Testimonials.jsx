import { useState, useEffect } from "react";
import { Container } from "../homepage/shared/Container";

const B2B = "/images/v4/testimonials/b2b";

// social: "linkedin" | "twitter" | null
// type: "quote" | "image"
const TESTIMONIALS = [
  {
    type: "image",
    name: "ImagiNXt · Jio World Centre",
    role: "AI Masterclasses at Scale",
    quote: "The Outskill team led 8 intensive sessions for 100+ industry professionals at Jio World Convention Centre, deep-diving into Claude Code, MCP, RAG Systems and custom AI workflows.",
    image: `${B2B}/b2b4.webp`,
    social: "linkedin",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7464321567137796097/",
  },
  {
    type: "quote",
    name: "Mohit Malhotra",
    role: "CEO, Neo Liv",
    quote: "This program didn't just upskill our people — it changed how we think about work as an organization.",
    social: null,
  },
  {
    type: "quote",
    name: "Kavin Kumar",
    role: "CTO, Tolaram",
    quote: "The sessions were well structured, highly engaging, and clearly articulated… The overall feedback from our leadership team has been extremely positive.",
    social: "linkedin",
  },
  {
    type: "image",
    name: "Adobe India Workshop",
    role: "Gen AI for Technical Writers",
    quote: "✨ Empowering Creativity with Gen AI at Adobe! We conducted an exclusive offline Gen AI Workshop for the Technical Content Writing Team at Adobe India.",
    image: `${B2B}/b2b3.webp`,
    social: "linkedin",
    url: "https://www.linkedin.com/posts/growthschool-generativeai-adobe-ugcPost-7275474169985691648-CFNW/?utm_source=share&utm_medium=member_desktop",
  },
  {
    type: "quote",
    name: "CHRO",
    role: "Larsen & Toubro",
    quote: "The session helped shift the conversation from what AI can do, to how leaders should work with AI, responsibly and thoughtfully.",
    social: null,
  },
  {
    type: "quote",
    name: "Shobha Shetty",
    role: "Head – IT, Neo Liv",
    quote: "People are coming up with various business cases, and they are trying to get this addressed on their own.",
    social: "linkedin",
  },
  // {
  //   type: "image",
  //   name: "LS Digital Group",
  //   role: "AI Skills Workshop",
  //   quote: "The shift to AI-first thinking is no longer a future conversation — it's already underway. Teams across LS Digital came together for a hands-on AI Skills Workshop.",
  //   image: `${B2B}/b2b1.webp`,
  //   social: "linkedin",
  //   url: "https://www.linkedin.com/posts/ai-skills-workshop-at-ls-digital-group-ugcPost-7450995369980833793-4vDW/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAASolgABYK1yU93nvvO1L-CQ2CSuHAMNG1Q",
  // },
  {
    type: "quote",
    name: "Chief People Officer",
    role: "KFintech",
    quote: "We saw a measurable shift in how our teams approach problem-solving with AI… No fluff, just results.",
    social: null,
  },
  {
    type: "quote",
    name: "Rajendra Gupta",
    role: "IT Head, Trans Maldivian Airways",
    quote: "A must training program for all Leadership team.",
    social: "linkedin",
  },
  {
    type: "image",
    name: "Milesh Gogad",
    role: "Chief Marketing Officer",
    quote: "We attended an AI in Marketing training expecting tons of 101s on futuristic platforms. What we got instead was… a gentle reality check.",
    image: `${B2B}/b2b5.webp`,
    social: "linkedin",
    url: "https://www.linkedin.com/posts/mileshgogad_we-attended-an-ai-in-marketing-training-expecting-share-7391411680955531264-qp9N/?utm_source=share&utm_medium=member_desktop&rcm=ACoAABSJ3GIB6ljpjw54s9HwvaZOhmatub4qys4",
  },
  {
    type: "quote",
    name: "Motorola",
    role: "",
    quote: "The summit fundamentally elevated the team's confidence in understanding foundational AI layers and actually building solutions.",
    social: null,
  },
  {
    type: "quote",
    name: "Sravan Kumar",
    role: "Head – IT, SBC Tanzania",
    quote: "The session gave us a clearer, more practical picture of what AI can realistically do versus where its limits still are.",
    social: "twitter",
  },
  {
    type: "image",
    name: "Utkarsh Heda",
    role: "Building Livspace | AI Generalist",
    quote: "🚀 Revolutionizing Brand Creativity with AI — GrowthSchool and Outskill conducted an exclusive Gen AI workshop for Unilever, one of India's leading FMCG giants.",
    image: `${B2B}/b2b6.webp`,
    social: "linkedin",
    url: "https://www.linkedin.com/posts/utkarsh-heda_generativeai-aiinmarketing-brandinnovation-activity-7348991133277921282-oiq8?utm_source=share&utm_medium=member_desktop&rcm=ACoAADMNQs8B9nhi9NNrEOd1YLJ1cw7-8Da34Lw",
  },
];

const INITIAL_COUNT = 9;

function SocialBadge({ type }) {
  if (!type) return null;
  if (type === "linkedin") {
    return (
      <img
        src="/b2b/b2blink.svg"
        alt="LinkedIn"
        width="36"
        height="36"
        className="absolute top-0 right-0 w-9 h-9"
        style={{ borderRadius: "0 16px 0 12px" }}
      />
    );
  }
  return (
    <div className="absolute top-0 right-0 w-9 h-9 flex items-center justify-center bg-black" style={{ borderRadius: "0 16px 0 12px" }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </div>
  );
}

function QuoteCard({ item }) {
  return (
    <div className="break-inside-avoid mb-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 relative flex flex-col gap-4">
      <SocialBadge type={item.social} />
      <p className="text-[15px] leading-[165%] text-v4-cream/75 flex-1">
        &ldquo;{item.quote}&rdquo;
      </p>
      <div className="min-w-0 pt-1">
        <p className="text-[13px] font-semibold text-v4-cream leading-tight">{item.name}</p>
        {item.role && <p className="text-[12px] text-v4-cream/50 mt-0.5 leading-tight">{item.role}</p>}
      </div>
    </div>
  );
}

function ImageCard({ item }) {
  const inner = (
    <div className="break-inside-avoid mb-4 rounded-2xl border border-white/10 bg-[#111] relative p-3">
      <SocialBadge type={item.social} />
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="w-full object-cover block rounded-xl"
      />
      <div className="pt-3 px-1 pb-1">
        <p className="text-[13px] leading-[160%] text-v4-cream/70 mb-3 line-clamp-3">{item.quote}</p>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-v4-cream leading-tight">{item.name}</p>
          {item.role && <p className="text-[12px] text-v4-cream/50 mt-0.5 leading-tight">{item.role}</p>}
        </div>
      </div>
    </div>
  );

  if (item.url) {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90 transition-opacity">
        {inner}
      </a>
    );
  }
  return inner;
}

export function B2BTestimonials() {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 1024 : false);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);
  // On desktop show all; on mobile respect showAll state
  const visible = (!isMobile || showAll) ? TESTIMONIALS : TESTIMONIALS.slice(0, INITIAL_COUNT);

  return (
    <section className="bg-v4-ink font-fira-sans text-v4-cream py-24">
      <Container>
        <p className="text-[13px] tracking-[1.75px] uppercase text-v4-cream/50 mb-3">
          Hear it from the teams
        </p>
        <h2 className="text-[clamp(28px,4vw,40px)] font-medium leading-[120%] text-v4-cream mb-12">
          Trusted by teams across industries
        </h2>

        {/* Masonry grid — 3 cols desktop, 1 mobile */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
          {visible.map((item, i) =>
            item.type === "image"
              ? <ImageCard key={i} item={item} />
              : <QuoteCard key={i} item={item} />
          )}
        </div>

        {!showAll && TESTIMONIALS.length > INITIAL_COUNT && (
          <div className="flex justify-center mt-10 lg:hidden">
            <button
              onClick={() => setShowAll(true)}
              className="h-11 px-8 rounded-lg border border-white/20 text-[15px] font-medium text-v4-cream hover:bg-white/5 transition-colors"
            >
              Load more
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
