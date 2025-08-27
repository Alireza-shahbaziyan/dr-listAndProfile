import { useState } from "react";
import PropTypes from "prop-types";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import MobileReviewHeader from "./MobileReviewHeader";
import MobileReviewCard from "./MobileReviewCard";

const Review = ({ userData, visibleReviews,setSelectItem }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [emblaRef] = useEmblaCarousel(
    {
      loop: false,
      direction: "rtl",
    },
    [Autoplay({ delay: 5000 })]
  );
 
  const reviews = Array.from({ length: visibleReviews });

  return (
    <div className="relative">
      <span onClick={()=>setSelectItem(4.5)}>
        <MobileReviewHeader  />
        </span>
      <p dir="rtl" className="text-accent-blue-dark  mt-2 py-2 w-full text-center text-sm">
        {visibleReviews}
        <span className="px-2">دیدگاه</span>
      </p>

      <div
        className="overflow-hidden px-6 "
        dir="rtl"
        {...(!isModalOpen && { ref: emblaRef })}
      >
        <div className="flex gap-4">
          {reviews.map((_, index) => (
            <div key={index} className="min-w-[95%] flex-shrink-0">
              <MobileReviewCard
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                user={userData}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Review.propTypes = {
  userData: PropTypes.object.isRequired,
  visibleReviews: PropTypes.number.isRequired,
  setSelectItem:PropTypes.func

};

export default Review;
