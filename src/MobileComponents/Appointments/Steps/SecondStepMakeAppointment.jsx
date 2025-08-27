import PropTypes from 'prop-types';
import { Hospital, Location } from 'iconsax-reactjs';

const SecondStepMakeAppointment = ({ offices, isReserveInfo, setIsReserveInfo }) => {
  const handleSelectOffice = (selectedOffice) => {
    setIsReserveInfo({
      ...isReserveInfo,
      office: selectedOffice.name,
      locationTime: selectedOffice.ads // Assuming you'll use it later
    });
  };

  return (
    <div>
      <div className="w-full my-4 font-semibold text-lg">انتخاب مطب</div>

      <div className="w-full flex flex-col gap-3">
        {offices.map((office) => {
          const isSelected = isReserveInfo.office === office.name;

          return (
            <label
              key={office.name}
              className={`flex items-center justify-between w-full p-4 rounded-xl border transition-colors cursor-pointer ${
                isSelected ? 'border-accent-blue-dark ' : 'border-background-card'
              }`}
            >
              <div>
                <div className="font-bold flex items-center gap-2">
                  <Hospital size={20} variant="Bold" />
                  {office.name}
                </div>
                <div className="text-sm text-text-primary mt-2 flex items-center gap-1 px-1">
                  <Location size={16} variant="Bold" />
                  {office.ads}
                </div>
              </div>

              <input
                type="radio"
                className="w-5 h-5 appearance-none border-2 border-accent-blue-dark rounded-full checked:bg-accent-blue-dark checked:border-accent-blue-dark cursor-pointer"
                checked={isSelected}
                onChange={() => handleSelectOffice(office)}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
};

SecondStepMakeAppointment.propTypes = {
  isReserveInfo: PropTypes.shape({
    type: PropTypes.string,
    office: PropTypes.string,
    locationTime: PropTypes.string
  }).isRequired,
  setIsReserveInfo: PropTypes.func.isRequired,
  offices: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      ads: PropTypes.string.isRequired
    })
  ).isRequired
};

export default SecondStepMakeAppointment;
