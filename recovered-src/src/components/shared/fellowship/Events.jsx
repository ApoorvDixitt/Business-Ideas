import PropTypes from "prop-types";

const Events = ({ backgroundImage, subtitle, title, cards }) => {
  return (
    <div
      className="w-full py-10 sm:py-20 bg-cover"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
      }}
    >
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <p className="text-sm font-medium text-white uppercase tracking-wide mb-2">
            {subtitle}
          </p>
          <h2 className="text-[28px] md:text-[42px] font-mackinac font-medium text-white leading-tight">
            {title}
          </h2>
        </div>

        {/* Cards Section */}
        <div className="flex flex-col md:flex-row justify-between gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#141414] border border-white/60 rounded-xl text-white p-6 flex-1"
            >
              <div className="border border-[#B8EF43] p-3 md:h-[200px] rounded-md">
                <div className="mb-4">
                  <img src={card.icon} alt={card.alt} className="w-10 h-10" />
                </div>
                <h3 className="text-base md:text-xl font-mackinac font-medium mb-2">
                  {card.title}
                </h3>
                <p className="text-sm md:text-base font-figtree font-normal text-gray-400">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Events.propTypes = {
  backgroundImage: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  cards: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Events;
