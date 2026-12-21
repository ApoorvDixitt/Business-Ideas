import PropTypes from "prop-types";

// 1440/12-col grid. Columns 1 and 12 stay empty; content on cols 2–11.
export function Container({ children, className = "", grid = false, as: Tag = "div" }) {
  return (
    <Tag className="mx-auto grid w-full max-w-[1440px] grid-cols-12 gap-x-[36px] px-[36px] mobile:grid-cols-6 mobile:gap-x-5 mobile:pl-[max(24px,env(safe-area-inset-left))] mobile:pr-[max(24px,env(safe-area-inset-right))]">
      <div
        className={`col-start-2 col-end-12 min-w-0 mobile:col-span-full ${
          grid ? "grid grid-cols-10 gap-x-[36px] mobile:block" : ""
        } ${className}`}
      >
        {children}
      </div>
    </Tag>
  );
}

Container.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  grid: PropTypes.bool,
  as: PropTypes.elementType,
};
