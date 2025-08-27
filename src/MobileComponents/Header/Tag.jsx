
import { CloseCircle, TickCircle } from "iconsax-reactjs";
import PropTypes from "prop-types";

function Tag({ text, type }) {
  const Icon = type === "success" ? TickCircle :  CloseCircle;
  const colorClass = type === "success" ? "text-green-400" : "text-state-error";

  return (
    <div dir="rtl" className="flex items-center gap-1 px-2 py-1 rounded-full text-sm">
      <Icon size={16} variant="Bold" className={`${colorClass}`} />
      {text}
    </div>
  );
}

Tag.propTypes = {
  text: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["success", "error"]).isRequired,
};

export default Tag;
