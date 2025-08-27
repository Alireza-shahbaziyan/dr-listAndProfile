import { ArrowLeft, Category } from 'iconsax-reactjs';
import PropTypes from 'prop-types';
import getDisplayedServices from '@/utils/getDisplayedServices';

const DoctorServices = ({ services }) => {
    if (services.length === 0) return null;
    services = getDisplayedServices(services, { justActive: false, max: 2 });
    return (
        <div className='flex items-center gap-2 w-full'>
            <Category className='md:w-6 md:h-6 w-4 h-4 text-accent-blue-dark' variant="Bold" />
            <span>خدمات</span>
            <ArrowLeft className='md:w-6 md:h-6 w-4 h-4' />
            {services.map((service, i) => (
                <span key={i} className='text-text-primary text-sm md:text-base'>{service.title}</span>
            ))}
        </div>
    );
};

DoctorServices.propTypes = {
    services: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            is_active: PropTypes.bool.isRequired,
        })
    ).isRequired,
};

export default DoctorServices;
