// Project: HiLifa
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { singleDocotrThunks } from "@/app/features/thunks/singleDocotrThunks";
import { Helmet } from "react-helmet";
// components
import DoctorProfile from "../components/DoctorProfile"
import NavbarMain from "../components/NavbarMain";
import NavbarChain from "../components/NavbarChain";
import NavbarPage from "../components/NavbarPage";
import DoctorInfo from "../components/DoctorInfo";
import LocationCard from "../components/LocationCard/LocationCard";
import DoctorExpertise from "../components/DoctorExpertise/DoctorExpertise";
import DoctorReviews from "../components/DoctorReviews";
import ReviewsHeader from "../components/ReviewsHeader";
import Review from "../components/Review/Review";
import InsuranceSearch from "../components/InsuranceSearch";
import SkillsSection from '@/components/SpecialtiesSection.jsx';

import QuestionsDocter from '../components/QuestionsComponents/QuestionsDocter'
import '../styles/globals.css';
import Footer from "../components/Footer/Footer";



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

function Doctor() {
    const { slug } = useParams();
    const dispatch = useDispatch();
    const { doctor, loading } = useSelector(state => state.doctor);
    
    useEffect(() => {
        dispatch(singleDocotrThunks(`/doctors/doctors/${slug}`));
      }, [slug]);
      console.log("DOCTOR IN PROFILE DOCTOR ",doctor);
      console.log("SLUG ",slug);
    const [visibleReviews, setVisibleReviews] = useState(2);
    const totalReviews = 10; // تعداد کل نظرات

    const handleLoadMore = () => {
        setVisibleReviews(prev => Math.min(prev + 2, totalReviews));
    };

    if (loading) {
        return (
          <main className="min-h-screen flex items-center justify-center">
            <p className="text-text-primary">در حال بارگذاری...</p>
          </main>
        );
      }
      
      if (!doctor || !doctor.full_name) {
        return (
          <main className="min-h-screen flex items-center justify-center">
            <p>اطلاعات پزشک یافت نشد</p>
          </main>
        );
      }

    return (
        <>
         <Helmet>
        <title>{doctor.meta?.meta_title_seo || 'هلیفا بزرگترین مرجع زیبایی '}</title>
        <meta name="description" content={doctor.meta?.meta_description_seo || ''} />
      </Helmet>
            <main className="min-h-screen">
                <NavbarMain />
                <div className="flex flex-col lg:flex-row-reverse ">
                    <aside className="lg:w-1/3 ">
                        <DoctorProfile />
                    </aside>
                    <div className="lg:w-2/3 space-y-6 bg-background p-10">
                        <NavbarChain />
                        <NavbarPage />
                        <h3 className="text-lg font-bold mb-2 flex flex-row-reverse text-text-primary">درباره دکتر {doctor.full_name}</h3>
                        <div className="">
                            <DoctorInfo />
                            <h3 className="text-lg font-bold my-4 mt-8 flex flex-row-reverse text-text-primary">ادرس مطب دکتر {doctor.full_name}</h3>
                            {
                                doctor.addresses.map((address,index)=>(
                                    <LocationCard
                                        key={index}
                                        address={address}
                                        modalSize={false} // Assuming you want to show the map in a modal
                                        setmodalSize={() => {}} // Placeholder function, replace with actual logic if needed
                                    />
                                ))
                            }
                            {/* <LocationCard />
                            <LocationCard /> */}
                            <h3 className="text-lg font-bold my-4 mt-8 flex flex-row-reverse text-text-primary">زمینه های تخصصی دکتر {doctor.full_name}</h3>
                            <DoctorExpertise />
                            <QuestionsDocter />
                            <DoctorReviews />
                            <ReviewsHeader />

                            {/* لیست نظرات با قابلیت لود بیشتر */}
                            <Review visibleReviews={visibleReviews} userData={userData} />

                            {/* دکمه نمایش بیشتر */}
                            {visibleReviews < totalReviews && (
                                <div className="flex justify-center mt-6">
                                    <button
                                        onClick={handleLoadMore}
                                        className="px-6 py-2 border border-accent-blue text-accent-blue rounded-full
                                                    hover:bg-accent-blue-dark hover:text-text-primary transition-colors duration-300
                                                    flex items-center gap-2"
                                    >
                                        مشاهده دیدگاه بیشتر
                                        <svg
                                            className="w-4 h-4 animate-bounce"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 13l-7 7-7-7"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                        <h3 className="text-lg font-bold my-4 mt-8 flex flex-row-reverse text-text-primary">بیمه های طرف قرارداد </h3>
                        <InsuranceSearch />
                        <h3 className="text-lg font-bold my-4 mt-8 flex flex-row-reverse text-text-primary">برچسب های پزشک</h3>
                        <SkillsSection />
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Doctor;