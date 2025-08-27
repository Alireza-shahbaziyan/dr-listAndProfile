import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// Components
import Header from "@/MobileComponents/Header/Header";
import MiddleBar from "@/MobileComponents/MiddleBar/MiddleBar";
import MobileModal from "@/MobileComponents/MobileModal/MobileModal";
import ModalContentSwitcher from "../MobileComponents/MobilePageCmp/ModalContentSwitcher";
import ModalActionButton from "../MobileComponents/MobilePageCmp/ModalActionButton";

// Redux
import { singleDocotrThunks } from "@/app/features/thunks/singleDocotrThunks";

const userData = {
  avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  name: "کاربر عادی",
  role: "کاربر عادی",
  doctor: "بهترین دکتر هیلیفا",
  rating: 5,
  review: "سپاس از زحمات دکتر برای تمامی خدماتش",
  tags: ["عمل بینی", "۲ ماه نقاهت"],
  recommend: true,
  date: "۲۰ آذر ۱۴۰۳",
  replies: 0,
  likes: 0,
};

const MobileDoctor = () => {
  const [modalSize, setModalSize] = useState(false);
  const [mainModalSize, setMainModalSize] = useState(false);
  const [selectItem, setSelectItem] = useState(1);

  const { slug } = useParams();
  const dispatch = useDispatch();
  const { error, loading } = useSelector(state => state.doctor);

  const visibleReviews = 5;

  // Open main modal when selectItem is 4.5
  useEffect(() => {
    if (selectItem === 4.5 && !mainModalSize) {
      setMainModalSize(true);
    }
  }, [selectItem, mainModalSize]);

  // Fetch doctor data
  useEffect(() => {
    dispatch(singleDocotrThunks(`/doctors/doctors/${slug}`));
  }, [slug, dispatch]);

  // Loading & error handling
  if (loading || error) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-text-primary">
          {loading ? "در حال بارگذاری..." : "خطا در دریافت اطلاعات"}
        </p>
      </main>
    );
  }

  return (
    <div className="text-text-primary relative overflow-hidden min-h-screen">
      {/* Background shapes */}
      <div className="absolute ellipse rounded-full top-40 -left-32 -rotate-45" />
      <div className="absolute ellipse rounded-full top-0 -right-32 rotate-45" />

      {/* Header & middle bar */}
      <Header
        setSelectItem={setSelectItem}
        setmainModalSize={setMainModalSize}
        mainModalSize={mainModalSize}
        setmodalSize={setModalSize}
        modalSize={modalSize}
      />
      <MiddleBar />

      {/* Main modal */}
      <MobileModal
        setmainModalSize={setMainModalSize}
        mainModalSize={mainModalSize}
        setselectItem={setSelectItem}
        selectItem={selectItem}
        modalSize={modalSize}
        setmodalSize={setModalSize}
        title=""
      >
        <ModalContentSwitcher
          setSelectItem={setSelectItem}
          selectItem={selectItem}
          modalSize={modalSize}
          setModalSize={setModalSize}
          mainModalSize={mainModalSize}
          setMainModalSize={setMainModalSize}
          userData={userData}
          visibleReviews={visibleReviews}
        />
        <ModalActionButton
          selectItem={selectItem}
          mainModalSize={mainModalSize}
          setMainModalSize={setMainModalSize}
          setSelectItem={setSelectItem}
        />
      </MobileModal>
    </div>
  );
};

export default MobileDoctor;
