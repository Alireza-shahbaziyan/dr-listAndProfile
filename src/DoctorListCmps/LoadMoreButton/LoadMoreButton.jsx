
import PropTypes from 'prop-types';

/**
 * A call-to-action button that loads more doctors when clicked.
 */
const LoadMoreButton = ({ onClick }) => {
  return (
    <div className="mt-6 text-center">
      <button
        onClick={onClick}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        مشاهده بیشتر
      </button>
    </div>
  );
};

LoadMoreButton.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default LoadMoreButton;
