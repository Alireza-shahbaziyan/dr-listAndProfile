import PropTypes from 'prop-types';
import OptionsSearchInput from './OptionsSearchInput';
import { Sort } from 'iconsax-reactjs';

// redux
import { useDispatch } from 'react-redux';
import { sortCurrentDoctorsByScore } from '@/app/features/slices/doctorsSlice'; 

const SortOptions = ({ onMapToggle, showMap }) => {
  const dispatch = useDispatch();

  const options = [
    { id: '0', label: 'محبوب ترین', action: () => {} },
    { id: '1', label: 'بالاترین امتیاز', action: () => dispatch(sortCurrentDoctorsByScore({ direction: 'desc' })) },
    { id: '2', label: 'جدیدترین', action: () => {} },
    { id: '3', label: 'بیشترین نوبت', action: () => {} },
  ];

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-5 px-4 py-2 mt-2 mb-4">
      <div className="flex flex-row items-center gap-4">
        <div className="flex items-center gap-1">
          <Sort />
          <span className="text-text-primary hidden md:block">مرتب سازی :</span>
        </div>

        {/* DESKTOP: inline buttons */}
        <div className="hidden md:flex flex-row items-center gap-5">
          {options.map(opt => (
            <button
              key={opt.id}
              onClick={opt.action}
              className="transition hover:text-blue-600"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <OptionsSearchInput onMapToggle={onMapToggle} showMap={showMap} />
    </div>
  );
};

SortOptions.propTypes = {
  onMapToggle: PropTypes.func.isRequired,
  showMap: PropTypes.bool.isRequired,
};

export default SortOptions;
