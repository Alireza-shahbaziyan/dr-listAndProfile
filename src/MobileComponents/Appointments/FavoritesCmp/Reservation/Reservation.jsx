import { useState, useEffect } from "react";
import {
  ArrowCircleLeft2,
  ArrowLeft,
  ArrowRight,
  Hospital
} from "iconsax-reactjs";
import PropTypes from "prop-types";

const weekdays = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه"];
const dates = [8, 9, 10, 11, 12,13,14];
const times = [
  { time: "09:00", available: false },
  { time: "10:00", available: false },
  { time: "11:00", available: true },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "14:00", available: true },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: true },
  { time: "19:00", available: true },
  { time: "20:00", available: true },
  { time: "21:00", available: true },
  { time: "22:00", available: true },
  { time: "23:00", available: true },
  { time: "24:00", available: true }
];

const Reservation = ({ isType, setIsReserveInfo }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  useEffect(() => {
    if (selectedDate && selectedTime) {
      const weekday = weekdays[dates.indexOf(selectedDate)];
      setIsReserveInfo(prev => ({
        ...prev,
        locationTime: `${weekday} ${selectedDate} - ${selectedTime}`
      }));
    }
  }, [selectedDate, selectedTime]);

  const getSelectedDateLabel = () => {
    if (!selectedDate || !selectedTime) return "انتخاب تاریخ و ساعت";
    const weekday = weekdays[dates.indexOf(selectedDate)];
    return `${weekday} ${selectedDate} - ${selectedTime}`;
  };

  return (
    <div className="flex flex-col items-center text-text-primary rounded-2xl w-full max-w-md mx-auto">
      <div className="flex flex-col gap-1 items-center border-b w-full border-b-background-card py-1 mb-2">
        <Hospital variant="Bold" size={32} />
        <h2 className="text-sm font-light">نوبت {isType}</h2>
      </div>

      <div className="w-full py-2 my-1 flex items-center justify-center bg-background-card">
        <div className="flex flex-col text-center ">
          <span className="text-sm">رزرو نزدیک‌ترین زمان ممکن</span>
          <span className="my-2 text-sm font-bold">{getSelectedDateLabel()}</span>
        </div>
        <button className="mr-2 text-LinearGradient3 text-xl">
          <ArrowCircleLeft2 size="32" variant="Bold" />
        </button>
      </div>

      {/* تاریخ و زمان انتخاب */}
      <div className="md:h-36 md:overflow-x-scroll mt-2 border-t w-full border-t-background-card py-1">
        {/* انتخاب تاریخ */}
        <div className="mt-4 w-full">
          <h3 className="font-semibold">انتخاب تاریخ</h3>
          <div className="flex items-center justify-between mt-2">
            <button className="text-LinearGradient3"><ArrowRight size={16} /></button>
            <span className="font-semibold">آذر ماه ۱۴۰۳</span>
            <button className="text-LinearGradient3"><ArrowLeft size={16} /></button>
          </div>
            {/* slect  */}
          <div className="flex gap-5 overflow-x-scroll mt-2 py-2 hide-scrollbar">
            {dates.map((day, index) => {
              const isSelected = selectedDate === day;
              return (
                <button
                  key={day}
                  className={`flex flex-col justify-between items-center p-2 w-12 h-[5.5rem] rounded-[1.5rem] text-sm whitespace-nowrap ${
                    isSelected ? "bg-background-card text-accent-blue-dark" : "bg-background-card"
                  }`}
                  onClick={() => setSelectedDate(day)}
                >
                  <span className="text-xs">{weekdays[index]}</span>
                  <span className="font-bold">{day}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* انتخاب زمان */}
        <div className="mt-4 w-full">
          <h3 className="font-semibold">انتخاب زمان</h3>
          <div className="grid grid-cols-4 gap-2 mt-2">
            {times.map(({ time, available }) => (
              <button
                key={time}
                disabled={!available}
                onClick={() => available && setSelectedTime(time)}
                className={`p-2 h-8 w-20 rounded-2xl text-sm bg-background-card transition-colors ${
                  !available
                    ? " text-text-secondary cursor-not-allowed"
                    : selectedTime === time
                    ? "bg-background-card text-accent-blue-dark"
                    : "bg-lightBlue3 hover:bg-lightBlue4"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

Reservation.propTypes = {
  isType: PropTypes.string.isRequired,
  setIsReserveInfo: PropTypes.func.isRequired
};

export default Reservation;
