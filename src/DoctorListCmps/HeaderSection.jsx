import NavbarMain from '@/components/NavbarMain';
import PageTitle from '@/DoctorListCmps/PageTitle/PageTitle';
import MobileNavigationButton from '../DoctorListCmps/MobileNavigationButton';

const HeaderSection = () => (
  <>
    <div className='hidden md:block'>
      <NavbarMain border={false} />
    </div>
    <MobileNavigationButton />
    <PageTitle />
  </>
);
export default HeaderSection;
