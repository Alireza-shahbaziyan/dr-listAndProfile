import { ThumbsUp, ReplyIcon, Heart } from "lucide-react";
import PropTypes from "prop-types";

function InteractionButtons({ replies, likes }) {
  return (
    <div className="flex items-center flex-row-reverse justify-between text-text-secondary text-sm">
      <div className="flex flex-row-reverse items-center gap-4 text-text-primary">
        <button className="flex items-center gap-1">
          <span className="hidden lg:block">{replies} پاسخ‌ها</span>
          <ReplyIcon className="w-4 h-4" />
        </button>
        <button className="items-center gap-1 text-text-primary lg:hidden flex">
          {likes}
          <Heart size={16} />
        </button>
        <button className="items-center gap-1 hover:text-text-primary rotate-180 hidden lg:flex">
          <ThumbsUp className="w-4 h-4" />
          {likes}
        </button>
        <button className="items-center gap-1 hover:text-text-primary hidden lg:flex">
          {likes}
          <ThumbsUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

InteractionButtons.propTypes = {
  replies: PropTypes.number.isRequired,
  likes: PropTypes.number.isRequired,
};

export default InteractionButtons;
