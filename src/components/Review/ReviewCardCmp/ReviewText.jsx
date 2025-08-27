import PropTypes from "prop-types";

function ReviewText({ doctor, review }) {
  return (
    <div className="pb-2 md:hidden">
      <p className="underline text-sm font-bold md:text-lg text-text-primary mt-4">{doctor}</p>
      <p className="text-sm text-text-primary text-right mt-2">{review}</p>
    </div>
  );
}

ReviewText.propTypes = {
  doctor: PropTypes.string.isRequired,
  review: PropTypes.string.isRequired,
};

export default ReviewText;
