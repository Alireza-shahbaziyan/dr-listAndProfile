import PropTypes from 'prop-types';
import DoctorCard from '../DoctorCard/DoctorCard';
import { useDoctorsData } from '@/hooks/useDoctorsData';
import { ArrowCircleDown } from 'iconsax-reactjs';
import { useSelector,useDispatch } from 'react-redux';
// import { incrementSize } from 'ژ/app/features/slices/doctorsSlice';
/**
 * Renders a responsive grid of doctor cards with map view support.
 */
const DoctorGrid = ({ showMap }) => {
  const {doctors} = useDoctorsData();
  const dispatch = useDispatch();
  const size = useSelector((state) => state.doctors.size);
  const count = useSelector((state) => state.doctors.count);

  return (
    <div 
      className={`flex flex-col items-center justify-center gap-5 transition-all duration-500 ease-in-out `}
    >
      {doctors.map((doc, index) => (
        <DoctorCard showMap={showMap} key={`${doc.slug}-${index}`} doctor={doc} />
      ))}
      <div className='w-full flex flex-col items-center justify-center text-accent-blue-light gap-4 py-2 mb-40'>
        <button 
          onClick={() => {
            dispatch({ type: 'doctors/incrementSize' });
          }}
        className='w-80 h-12 border rounded-2xl border-accent-blue-light
        items-center justify-center flex gap-2 hover:bg-accent-blue-light hover:text-white transition-colors duration-300
        '> <span>مشاهده بیشتر </span>
           <ArrowCircleDown size={24} /></button>
        <p className='text-sm '>

          {size} از {count} پزشک
        </p>
      </div>
    </div>
  );
};

DoctorGrid.propTypes = {
  doctors: PropTypes.arrayOf(
    PropTypes.shape({
      slug: PropTypes.string.isRequired,
    })
  ).isRequired,
  showMap: PropTypes.bool,
};

DoctorGrid.defaultProps = {
  showMap: false,
};

export default DoctorGrid;