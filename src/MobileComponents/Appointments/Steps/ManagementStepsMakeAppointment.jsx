import { useState } from "react";
import PropTypes from "prop-types";
import { Calendar2, Map1 } from "iconsax-reactjs";

import Reservation from "../FavoritesCmp/Reservation/Reservation";
import FirstStepMakeAppointment from "./FirstStepMakeAppointment";
import SecondStepMakeAppointment from "./SecondStepMakeAppointment";
import FourthStepMakeAppointment from "./FourthStepMakeAppointment";

// Dummy office data
const offices = [
  { name: "مطب زعفرانیه", ads: "2تهران،سعادت آباد، کوچه 14 پلاک 8 واحد 5" },
  { name: "مطب زعفرانیه1", ads: "تهران،سعادت آباد، کوچه 14 پلاک 8 واحد 5" },
  { name: "2مطب زعفرانیه", ads: "تهران،سعادت آباد، کوچه 14 8 واحد 5" }
];

const ManagementStepsMakeAppointment = ({ setMainModalSize, setSelectItem }) => {
  const [step, setStep] = useState(1);
  const [reservationInfo, setReservationInfo] = useState({
    type: "",
    office: "",
    locationTime: ""
  });

  const isFinalStep = step === 4;

  const handleNext = () => {
    if (!isFinalStep) {
      setStep(prev => prev + 1);
    } else {
      setSelectItem(1);
      setMainModalSize(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <FirstStepMakeAppointment
            isReserveInfo={reservationInfo}
            setIsReserveInfo={setReservationInfo}
          />
        );
      case 2:
        return (
          <SecondStepMakeAppointment
            offices={offices}
            isReserveInfo={reservationInfo}
            setIsReserveInfo={setReservationInfo}
          />
        );
      case 3:
        return (
          <Reservation
            isType={reservationInfo.type}
            setIsReserveInfo={setReservationInfo}
          />
        );
      case 4:
        return <FourthStepMakeAppointment isReserveInfo={reservationInfo} />;
      default:
        return null;
    }
  };

  const ButtonStyleBase =
    "w-full my-2 px-6 h-14 md:h-12 py-2 border rounded-2xl flex justify-center items-center";

  const FinalStepButtons = () => (
    <div className="flex flex-col w-full">
      <button
        onClick={handleNext}
        className={`${ButtonStyleBase} border-accent-blue-dark bg-accent-blue-dark text-text-primary`}
      >
        <Calendar2 size="24" variant="Bold" className="mx-2" />
        نوبت‌های من
      </button>
      <button
        onClick={handleNext}
        className={`${ButtonStyleBase} border-accent-blue-dark text-accent-blue-dark`}
      >
        <Map1 size="24" variant="Bold" className="mx-2" />
        نوبت‌های من
      </button>
    </div>
  );

  return (
    <div
      dir="rtl"
      className="h-full md:min-h-0 py-4 md:py-0 inset-1 flex md:block flex-col justify-between text-text-primary"
    >
      <div className="h-2/3">
        {!isFinalStep && (
          <h1 className="w-full my-4 text-center font-bold">رزرو نوبت</h1>
        )}
        {renderStep()}
      </div>

      <div className="w-full flex justify-between p-4">
        {!isFinalStep ? (
          <button
            onClick={handleNext}
            className="w-full h-14 px-6 py-2 border border-accent-blue-dark rounded-2xl bg-actext-accent-blue-dark text-accent-blue-dark"
          >
            ادامه
          </button>
        ) : (
          <FinalStepButtons />
        )}
      </div>
    </div>
  );
};

ManagementStepsMakeAppointment.propTypes = {
  setMainModalSize: PropTypes.func.isRequired,
  setSelectItem: PropTypes.func.isRequired
};

export default ManagementStepsMakeAppointment;
