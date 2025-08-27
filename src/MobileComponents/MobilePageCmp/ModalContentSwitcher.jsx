import PropTypes from "prop-types";
import About from "@/MobileComponents/MobileDoctorInfo/About";
import LocationCard from "@/components/LocationCard/LocationCard";
import DoctorExpertise from "@/components/DoctorExpertise/DoctorExpertise";
import Review from "@/components/Review/Review";
import MobileReview from "@/MobileComponents/Review/MobileReview";
import EditCommentCmp from "@/MobileComponents/Review/AddReview/EditCommentCmp";
import InsuranceSearch from "@/components/InsuranceSearch"
import SkillsSection from "@/components/SpecialtiesSection";
import MangmentStepsMakeAppointment from "../Appointments/Steps/ManagementStepsMakeAppointment";
import { useSelector } from "react-redux";
import clsx from 'clsx';

const ModalContentSwitcher = ({
  setSelectItem,
  selectItem,
  modalSize,
  setModalSize,
  mainModalSize,
  setMainModalSize,
  userData,
  visibleReviews,
}) => {
  const {addresses} = useSelector(state=>state.doctor.doctor);
    // addresses for  LocationCard 
  switch (selectItem) {
    case 1:
      return <>
        <About />
      </>;
    case 2:
      return (
        <div className={clsx('flex flex-col gap-4  mb-20',{
          "mt-4 px-2": !modalSize,
        })}>
          {
            addresses.map(address=><LocationCard key={address} addresses={address} modalSize={modalSize} setmodalSize={setModalSize} />)
          }
          {/* <LocationCard modalSize={modalSize} setmodalSize={setModalSize} /> */}
        </div>
      );
    case 3:
      return <DoctorExpertise />;
    case 4:
      return mainModalSize ? (
        <Review visibleReviews={visibleReviews} userData={userData} />
      ) : (
        <MobileReview
          setSelectItem={setSelectItem}
          visibleReviews={visibleReviews}
          userData={userData}
          setmainModalSize={setMainModalSize}
        />
      );
    case 4.5:
      return <EditCommentCmp />;

    case 5:
      return <InsuranceSearch />;
    case 6:
      return <SkillsSection />;
    case 7:
      setMainModalSize(true)
      return <MangmentStepsMakeAppointment setMainModalSize={setMainModalSize} setSelectItem={setSelectItem} />;
    default:
      return null;
  }
};

ModalContentSwitcher.propTypes = {
  selectItem: PropTypes.number.isRequired,
  setSelectItem: PropTypes.func,
  modalSize: PropTypes.bool.isRequired,
  setModalSize: PropTypes.func.isRequired,
  mainModalSize: PropTypes.bool.isRequired,
  setMainModalSize: PropTypes.func.isRequired,
  userData: PropTypes.shape({
    avatar: PropTypes.string,
    name: PropTypes.string,
    role: PropTypes.string,
    doctor: PropTypes.string,
    rating: PropTypes.number,
    review: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    recommend: PropTypes.bool,
    date: PropTypes.string,
    replies: PropTypes.number,
    likes: PropTypes.number
  }).isRequired,
  visibleReviews: PropTypes.number.isRequired

};

export default ModalContentSwitcher;
