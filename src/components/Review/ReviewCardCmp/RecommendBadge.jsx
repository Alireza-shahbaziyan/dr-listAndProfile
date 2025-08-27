import ThumbsUp from '@/assets/ThumbsUp.svg'

function RecommendBadge() {
    return (
      <span className="hidden md:flex text-accent-blue bg-text-primary px-3 py-1 rounded-full items-center gap-1">
        پیشنهاد می‌کنم
        <img src={ThumbsUp}/>
      </span>
    );
  }
  
  export default RecommendBadge;
  