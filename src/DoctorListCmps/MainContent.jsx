import PropTypes from 'prop-types'
import DoctorGrid from '@/DoctorListCmps/DoctorGrid/DoctorGrid';
import DoctorsMap from '@/DoctorListCmps/DoctorsMap/DoctorsMap';

const MainContent = ({
  showMap,
}) => (
  <div className='flex flex-row-reverse'>
    {showMap && <DoctorsMap />}
    <div className={`${showMap ? 'w-1/2' : 'w-full'} flex-col justify-center items-center transition-all duration-500 ease-in-out px-4`}> 
      <DoctorGrid showMap={showMap} />
    </div>
  </div>
);
MainContent.propTypes={
  showMap:PropTypes.bool.isRequired
}
export default MainContent;


