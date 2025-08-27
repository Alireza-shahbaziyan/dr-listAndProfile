import PropTypes from "prop-types";

const NextStepBtn = ({ onClick, label = "ادامه" }) => {
  return (
    <div className="w-full px-4 flex items-end h-auto md:h-auto my-2">
      <button
        className="w-full border hover:bg-LinearGradient3 hover:text-white border-LinearGradient3 py-2 px-4 text-center rounded-2xl h-14 text-LinearGradient3"
        onClick={onClick}
      >
        {label}
      </button>
    </div>
  );
};

NextStepBtn.propTypes = {
  onClick: PropTypes.func.isRequired,
  label: PropTypes.string,
};

export default NextStepBtn;
