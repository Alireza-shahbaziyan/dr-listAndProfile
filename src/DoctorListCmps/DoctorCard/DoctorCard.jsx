import { clsx } from 'clsx';
import PropTypes from 'prop-types';
import DoctorInfo from './DoctorInfo';
import DoctorServices from './DoctorServices';
import DoctorLocation from './DoctorLocation';

import ReserveButton from './ReserveButton';
import TagsSlider from './TagsSlider';
import Conent from './Conent';
import NextAppointment from './NextAppointment';

const DoctorCard = ({ doctor, showMap }) => {
  const hasAddresses = doctor.addresses.length > 0;


  return (
    <div
    onClick={() => console.log(doctor)}
      className={clsx(
        'rounded-[2rem] min-h-96 md:min-h-36 shadow-sm bg-primary relative',
        showMap
          ? 'lg:w-[36rem] md:min-w-[390px] p-4'
          : 'lg:w-[1080px] md:min-w-[780px]'
      )}
    >
      <div className='h-32 w-full px-4 py-2 flex justify-between items-center'>
        <DoctorInfo doctor={doctor} showMap={showMap} />
        <div className='md:block hidden'>
          <ReserveButton showMap={showMap} />
        </div>
      </div>

      <TagsSlider showMap={showMap} score={doctor.score} />

      <div
        className={clsx(
          'md:h-32 text-sm md:text-base w-full lg:w-2/3 flex items-end py-4',
          showMap && 'text-xs'
        )}
      >
        <div className='flex flex-col gap-4 px-2 py-2'>
          <DoctorServices services={doctor.services}/>
          <DoctorLocation addresses={doctor.addresses} hasAddresses={hasAddresses} />
        </div>

      </div>

      <div className='md:hidden'>{!showMap && <NextAppointment />}</div>
      <Conent />
      <div className='md:hidden'><ReserveButton showMap={showMap} /></div>
    </div>
  );
};

DoctorCard.propTypes = {
  doctor: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    full_name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    about: PropTypes.string,
    medical_code: PropTypes.string,
    score: PropTypes.number,
    city: PropTypes.string,
    services: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string,
        is_active: PropTypes.bool,
      })
    ),
    district: PropTypes.string,
    skills: PropTypes.arrayOf(
      PropTypes.shape({
        slug: PropTypes.string,
        title: PropTypes.string,
      })
    ),
    cups_number: PropTypes.number,
    addresses: PropTypes.arrayOf(
      PropTypes.shape({
        address: PropTypes.string.isRequired,
      })
    ).isRequired,
  }).isRequired,
  showMap: PropTypes.bool,
};

export default DoctorCard;
