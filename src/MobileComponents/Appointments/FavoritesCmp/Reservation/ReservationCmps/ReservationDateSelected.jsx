import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowCircleLeft, ArrowCircleRight } from "iconsax-react";
import PropTypes from "prop-types";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
import { useRef } from "react";

const ReservationDateSelected = ({ setSelectedDate, selectedDate, weekdays, dates }) => {
  const swiperRef = useRef(null);

  return (
    <div className="mt-4 w-full">
      <h3 className="font-semibold">انتخاب تاریخ</h3>
      <div className="flex items-center justify-center mt-2">
        <button className="text-LinearGradient3" onClick={() => swiperRef.current?.slidePrev()}>
          <ArrowCircleRight size="24" variant="Bold" />
        </button>
        <span className="font-light mx-2">آذر ماه ۱۴۰۳</span>
        <button className="text-LinearGradient3" onClick={() => swiperRef.current?.slideNext()}>
          <ArrowCircleLeft size="24" variant="Bold" />
        </button>
      </div>
      {/* Swiper for Date Selection */}
      <Swiper
        modules={[Navigation]}
        navigation={false}
        slidesPerView={5}
        spaceBetween={10}
        className="mt-2 py-2"
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {dates.map((day, index) => (
          <SwiperSlide key={day} className="flex justify-center">
            <button
              className={`flex flex-col items-center p-2 w-16 h-20 rounded-[1.5rem] justify-between py-4 text-sm whitespace-nowrap ${
                selectedDate === day ? "bg-LinearGradient3 text-white" : "bg-lightBlue3"
              }`}
              onClick={() => setSelectedDate(day)}
            >
              <span className="text-xs">{weekdays[index]}</span>
              <span className="font-bold bg-white text-xs rounded-full px-2 py-1 text-black">{day}</span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

ReservationDateSelected.propTypes = {
  setSelectedDate: PropTypes.func.isRequired,
  selectedDate: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  weekdays: PropTypes.array.isRequired,
  dates: PropTypes.array.isRequired,
};

export default ReservationDateSelected;
