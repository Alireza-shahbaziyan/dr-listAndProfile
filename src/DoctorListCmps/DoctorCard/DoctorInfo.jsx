import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Cup } from 'iconsax-reactjs';
import { clsx } from 'clsx';

const DoctorInfo = ({ doctor, showMap }) => {

  return (
    <div className={clsx('flex items-center gap-4 w-full', showMap ? '' : '')}>
      <Link to={`/doctor-profile/${doctor.slug}`}>
        <div className="overflow-hidden w-20 h-20 md:w-[112px] md:h-[112px]">
          <img
            src={doctor.image}
            alt="Doctor"
            className="w-full h-full object-center object-cover rounded-full"
          />
        </div>
      </Link>
      <div className="flex flex-col gap-2">
        <Link to={`/doctor-profile/${doctor.slug}`}>
          <h3 className="text-lg font-bold leading-7 text-text-primary">{doctor.full_name}</h3>
        </Link>
        <p className="text-sm font-normal text-text-secondary">
          {doctor.skills.map((e) => (
            <span key={e.slug}>{e.title}</span>
          ))}
        </p>
        <div className="flex items-center gap-1">
          <Cup variant="Bold" className='text-accent-blue-dark' size={24} />
          <span className="text-sm font-normal">{doctor.cups_number}</span>
          <span className="font-normal text-text-primary">4 نشان</span>
        </div>
      </div>
    </div>
  );
};

DoctorInfo.propTypes = {
    doctor: PropTypes.array,
    showMap: PropTypes.bool,
    };

export default DoctorInfo;
