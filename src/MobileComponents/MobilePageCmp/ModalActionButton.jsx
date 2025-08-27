import PropTypes from "prop-types";
import ReserveAppointmentButton from "../ReserveAppointmentButton";
import ReviewSubmitButton from "../Review/ReviewSubmitButton";


const ModalActionButton = ({
  selectItem,
  mainModalSize,
  setMainModalSize,
  setSelectItem
}) => {
  if (selectItem === 4.5 ||selectItem === 7 ) {
    return null;
  }

  if (selectItem === 4 && mainModalSize) {
    return (
      <ReviewSubmitButton
        setmainModalSize={setMainModalSize}
        setselectItem={setSelectItem}
      />
    );
  }

  return <ReserveAppointmentButton setSelectItem={setSelectItem} />;
};

ModalActionButton.propTypes = {
  selectItem: PropTypes.number.isRequired,
  mainModalSize: PropTypes.bool.isRequired,
  setMainModalSize: PropTypes.func.isRequired,
  setSelectItem: PropTypes.func.isRequired
};

export default ModalActionButton;
