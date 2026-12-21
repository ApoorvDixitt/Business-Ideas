const WhoMobile = () => {
  return (
    <section className="w-full bg-[#121212] py-8 block sm:hidden">
      <div className="w-[90%] mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <p className="text-sm font-medium text-white uppercase tracking-wide mb-2">
            AI For All Stages
          </p>
          <h2 className="text-[30px] text-white font-mackinac font-normal">
            Who is Outskill for?
          </h2>
        </div>

        {/* Card 1 */}
        <div
          className="w-full h-[240px] overflow-hidden flex flex-col justify-center p-6 mb-6 rounded-xl border border-white/20"
          style={{
            backgroundImage: "url('/homepage/osmd1.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h3 className="text-white text-2xl font-mackinac font-medium mb-1">
            1-3 Yrs
          </h3>
          <p className="text-white text-sm font-normal font-figtree mb-4">
            of Experience
          </p>
          <p className="text-[#FFFFFD99] text-sm font-normal font-figtree">
            Stand out early by leveraging AI as your competitive edge.
          </p>
        </div>

        {/* Card 2 */}
        <div
          className="w-full h-[240px] overflow-hidden flex flex-col justify-center p-6 mb-6 rounded-xl border border-white/20"
          style={{
            backgroundImage: "url('/homepage/osmd3.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h3 className="text-white text-2xl font-mackinac font-medium mb-1">
            3-9 Yrs
          </h3>
          <p className="text-white text-sm font-normal font-figtree mb-4">
            of Experience
          </p>
          <p className="text-[#FFFFFD99] text-sm font-normal font-figtree">
            Lead AI-driven projects and deliver impactful solutions.
          </p>
        </div>

        {/* Card 3 */}
        <div
          className="w-full h-[240px] overflow-hidden flex flex-col justify-center p-6 mb-6 rounded-xl border border-white/20"
          style={{
            backgroundImage: "url('/homepage/osmd2.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h3 className="text-white text-2xl font-mackinac font-medium mb-1">
            10+ Yrs
          </h3>
          <p className="text-white text-sm font-normal font-figtree mb-4">
            of Experience
          </p>
          <p className="text-[#FFFFFD99] text-sm font-normal font-figtree">
            Manage AI teams and drive organizational transformation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoMobile;
