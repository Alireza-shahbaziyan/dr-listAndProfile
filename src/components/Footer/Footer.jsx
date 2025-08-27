import EnamadGold from '../../assets/enamadGold.png'
import enamd from '../../assets/enamad.png'

import SupportSocialMedia from "./SupportSocialMedia";
import IconAndNumber from './IconAndNumber';

const Footer = () => {
    return (
        <>
            <footer dir="rtl" className="w-full grid  bg-primary text-text-primary pt-12 pb-6 px-6 md:px-16 lg:px-24 text-sm rounded-t-3xl">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-2 ">

                    <IconAndNumber/>

                    {/* Quick Access */}
                    <div className=''>
                        <h3 className="font-bold pb-5">دسترسی سریع</h3>
                        <ul className="space-y-8 text-text-gray">
                            <li className='hover:text-background-hover cursor-pointer'>مشاوره آنلاین</li>
                            <li className='hover:text-background-hover cursor-pointer'>نوبت دهی مطب</li>
                            <li className='hover:text-background-hover cursor-pointer'>بررسی علائم</li>
                            <li className='hover:text-background-hover cursor-pointer'>پزشک هوشمند</li>
                            <li className='hover:text-background-hover cursor-pointer'>مجله سلامت</li>
                            <li className='hover:text-background-hover cursor-pointer'>دنیای سلامت</li>
                        </ul>
                    </div>

                    {/* With Healifa */}
                    <div>
                        <h3 className="font-bold pb-5">با هیلیفـا</h3>
                        <ul className="space-y-8 text-text-gray">
                            <li className='hover:text-background-hover cursor-pointer'>تبلیغات</li>
                            <li className='hover:text-background-hover cursor-pointer'>تماس با ما</li>
                            <li className='hover:text-background-hover cursor-pointer'>درباره ما</li>
                            <li className='hover:text-background-hover cursor-pointer'>فرصت‌های شغلی</li>
                        </ul>
                    </div>

                    {/* Healifa Guide */}
                    <div className=''>
                        <h3 className="font-bold pb-5">راهنمای هیلیفـا</h3>
                        <ul className="space-y-8 text-text-gray">
                            <li className='hover:text-background-hover cursor-pointer'>سوالات متداول</li>
                            <li className='hover:text-background-hover cursor-pointer'>حریم خصوصی</li>
                            <li className='hover:text-background-hover cursor-pointer'>DMCA</li>
                        </ul>
                    </div>

                    <div className="w-full text-text-primary  p-4">
                        <h3 className="font-bold ">خبـرنامــه</h3>
                        <p className="text-text-gray py-2">برای به‌روزرسانی در خبرنامه مشترک شوید</p>
                        <div className="flex items-center gap-2 py-2 relative w-60">
                            <input
                                type="email"
                                placeholder="آدرس ایمیل"
                                className="bg-background w-full text-text-primary placeholder:text-text-gray rounded-lg px-4 py-3 "
                            />
                            <button className="absolute left-0 bg-accent-blue-light text-text-primary rounded-l-xl rounded-r-2xl px-4 py-2">ثبت</button>
                        </div>
                    </div>

                </div>

                {/* Newsletter and Certifications */}
                <div className="flex flex-col md:flex-row justify-end items-center mt-12 gap-6">

                    <div className="flex items-center gap-4 md:px-20">
                        <img src={EnamadGold} />
                        <img src={enamd} />
                    </div>
                </div>

                {/* Support and Social Media */}
                <SupportSocialMedia />

                {/* Bottom note */}
                <div className="text-center text-text-gray mt-12 border-t border-gray-700 pt-4 text-xs">
                    کلیه حقوق مادی و معنوی این سایت نزد هیلیفـا محفوظ است
                </div>
            </footer>
        </>
    );
};

export default Footer;
