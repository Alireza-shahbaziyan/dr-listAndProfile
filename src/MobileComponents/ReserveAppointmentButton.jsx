import PropTypes from 'prop-types';

const ReserveAppointmentButton = ({ setSelectItem }) => {
  return (
    <div className="fixed bottom-4 w-full left-0 flex justify-center z-50 ">
      <button
        onClick={() => setSelectItem(7)}
        className="py-2 h-14 px-4 bg-accent-blue-light w-11/12 rounded-2xl"
      >
        رزرو نوبت
      </button>
    </div>
  );
};

ReserveAppointmentButton.propTypes = {
  setSelectItem: PropTypes.func,
};

export default ReserveAppointmentButton;
