import PropTypes from "prop-types";

function HeaderInfo({ date, tags, recommend }) {
  return (
    <div className="flex flex-wrap flex-row gap-2 text-sm items-center justify-end">
      <span className="text-center text-text-primary">{date}</span>
      {tags.map((tag, index) => (
        <span key={index} className="hidden md:block bg-accent-purple text-text-primary px-3 py-1 rounded-full">
          {tag}
        </span>
      ))}
      {recommend && <RecommendBadge />}
    </div>
  );
}

import RecommendBadge from "./RecommendBadge";

HeaderInfo.propTypes = {
  date: PropTypes.string.isRequired,
  tags: PropTypes.array.isRequired,
  recommend: PropTypes.bool,
};

export default HeaderInfo;
