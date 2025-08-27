import SortOptions from '@/DoctorListCmps/SortBar/SortOptions';
import HeaderSection from '@/DoctorListCmps/HeaderSection';
import StatusSection from '@/DoctorListCmps/StatusSection';
import FiltersGrid from '@/DoctorListCmps/Filters/FiltersGrid.jsx';
import MainContent from '@/DoctorListCmps/MainContent';
// hooks
import { useDoctorsData } from '@/hooks/useDoctorsData';
import {useState} from 'react';

// lib 
import { Helmet } from "react-helmet";
import { useSelector } from 'react-redux';
import DoctorsListMap from '@/DoctorListCmps/DoctorsListMap/DoctorsListMap';
// -------------------------------------------------
const DoctorsList = () => {
  const meta = useSelector((state) => state.doctors.meta);
  const {doctors, loading, error} = useDoctorsData();
  const [showMap, setShowMap] = useState(false);
  const onMapToggle = () => setShowMap((m) => !m);
console.log(doctors);

  return (
    <>
     <Helmet>
        <title>{meta?.meta_title_seo || 'هلیفا بزرگترین مرجع زیبایی '}</title>
        <meta name="description" content={meta?.meta_description_seo || ''} />
      </Helmet>
    <div dir="rtl" className='text-text-primary w-full embla'>
      <HeaderSection/>

      <div className='flex flex-col items-center hide-scrollbar '>
        <FiltersGrid/>
        <div className='hidden md:block'>
          <SortOptions onMapToggle={onMapToggle} showMap={showMap}/>
        </div>
        <DoctorsListMap/>
      </div>

      <MainContent
        showMap={showMap}
        onMapToggle={onMapToggle}
      />
      <StatusSection
        loading={loading}
        error={error}
        nextPage={null}
        loadMore={null}
        filtered={doctors}
      />
    </div>
    </>
  );
};

export default DoctorsList;
