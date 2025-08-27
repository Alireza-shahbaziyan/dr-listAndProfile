import { useState } from 'react';
import { Location } from 'iconsax-reactjs';
import PropTypes from 'prop-types';
import OtherAddresses from './OtherAddresses';

const DoctorLocation = ({ addresses, hasAddresses }) => {
  const [showAll, setShowAll] = useState(false);

  if (!hasAddresses || !addresses.length) {
    return (
      <div className='flex items-center gap-2'>
        <Location variant="Bold" className='text-accent-blue-dark md:w-6 md:h-6 w-4 h-4' />
        <span>محل نامشخص</span>
      </div>
    );
  }

  const mainAddress = addresses[0];
  const otherAddresses = addresses.slice(1);
  return (
    <div className='flex items-start gap-2 flex-col'>
      <div className='flex items-start gap-2'>
        <Location variant="Bold" className='text-accent-blue-dark md:w-6 md:h-6 w-4 h-4 mt-1' />
        <div className='text-sm'>
          {mainAddress.title && <strong>{mainAddress.title} </strong>}
          {mainAddress.address}
        </div>
      </div>

      {otherAddresses.length > 0 && (
        <>
          {!showAll ? (
            <OtherAddresses setShowAll={setShowAll} count={addresses.length-1}/>
          ) : (
            <div className='ml-6 mt-1 space-y-1 text-sm'>
              {otherAddresses.map((a, i) => (
                <div key={i}>
                  {a.title && <strong>{a.title} </strong>}
                  {a.address}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

DoctorLocation.propTypes = {
  addresses: PropTypes.array.isRequired,
  hasAddresses: PropTypes.bool.isRequired,
};

export default DoctorLocation;
