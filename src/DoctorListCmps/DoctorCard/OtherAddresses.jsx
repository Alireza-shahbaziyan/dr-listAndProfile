import { LocationAdd } from 'iconsax-reactjs';
import PropTypes from 'prop-types';

const OtherAddresses = ({ count,setShowAll }) => (
    <button onClick={()=>setShowAll(true)} className='flex items-center gap-1 text-sm'>
        <LocationAdd variant="Bold" className='text-accent-blue-dark md:w-6 md:h-6 w-4 h-4' />
        <span>+ {count} ادرس دیگر</span>
    </button>
);

OtherAddresses.propTypes = {
    count: PropTypes.number.isRequired,
    setShowAll:PropTypes.func
};


export default OtherAddresses;
