"use client";
import PropTypes from "prop-types";
import HeaderInfo from '@/components/Review/ReviewCardCmp/HeaderInfo'
import UserInfo from "@/components/Review/ReviewCardCmp/UserInfo";
import ReviewText from "@/components/Review/ReviewCardCmp/ReviewText";
import InteractionButtons from "@/components/Review/ReviewCardCmp/InteractionButtons";
import Modal from '@/utils/Modal';
import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
const replayanswer = [
  { id: 0, isDoctor: true, userName: "دکتر رضا احمدی", answer: "ممنونم از نظر مفیدتون", date: "20 آذر" },
  { id: 1, isDoctor: false, userName: "کاربر عادی", answer: "ممنونم از نظر مفیدتون", date: "20 آذر" },
  { id: 2, isDoctor: false, userName: "کاربر عادی", answer: "ممنونم از نظر مفیدتون", date: "20 آذر" },
  { id: 3, isDoctor: false, userName: "کاربر عادی", answer: "ممنونم از نظر مفیدتون", date: "20 آذر" },
]
function MobileReviewCard({ user ,isModalOpen, setIsModalOpen}) {

  return (
    <>
      <div
        className={clsx(
          "md:bg-card-bg bg-background-card text-card-text px-4 py-2 rounded-2xl transition-all duration-300",
          {
            'z-[101] fixed top-1/4 right-0 min-w-full animate-slide-up': isModalOpen,
          }
        )}
        dir="rtl"
      >
        <HeaderInfo date={user.date} tags={user.tags} recommend={user.recommend} />
        <div className="flex items-center justify-between">
          <UserInfo avatar={user.avatar} name={user.name} role={user.role} rating={user.rating} doctor={user.doctor} review={user.review} />
        </div>
        <ReviewText doctor={user.doctor} review={user.review} />
        <span onClick={() => setIsModalOpen(true)}><InteractionButtons replies={user.replies} likes={user.likes} /></span>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="">
        <h1 className="px-4  w-full text-center font-bold">پاسخ‌ها به این دیدگاه</h1>
        <div className="px-4 py-2 flex flex-col gap-5 justify-around">
          {
            replayanswer.map(e => (
              <div key={e.id} className="flex justify-between items-center p-2 border-b border-b-background-card text-sm min-h-12 ">
                <div className="text-xs self-start ">{e.date}</div>
                <div className="flex gap-4">
                  <div className="text-end">
                    <h3 className="py-2 font-semibold">{e.userName}</h3>
                    <p className="text-xs">{e.answer}</p>
                  </div>
                  <div><img className="w-10 h-10 rounded-xl" src={user.avatar} /></div>
                </div>
              </div>
            ))
          }
        </div>
        <div dir="rtl" className="bg-card-bg h-20 fixed bottom-0 right-0 w-full py-2 px-4 flex justify-center items-center">
          <img className="w-10 h-10 object-center object-cover rounded-r-xl overflow-hidden -m-[2px]" src={user.avatar} />
          <input type="text" placeholder="پاسخ به این دیدگاه..." className="h-10 bg-accent-purple py-2 px-4 rounded-l-lg  w-3/4" />
          <ArrowLeft className="text-accent-blue-light absolute left-[12%]" />
        </div>
      </Modal>
    </>
  );
}

MobileReviewCard.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    doctor: PropTypes.string.isRequired,
    review: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    recommend: PropTypes.bool,
    replies: PropTypes.number.isRequired,
    likes: PropTypes.number.isRequired,
  }).isRequired,
  isModalOpen:PropTypes.bool,
  setIsModalOpen:PropTypes.func
};

export default MobileReviewCard;
