import { TickCircle } from "iconsax-react";


const ReceiptAppointment = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[375px] bg-white rounded-2xl shadow-md p-4">
        <div className="flex flex-col items-center">
          <TickCircle className="text-green-500 w-12 h-12" variant="Bold" />
          <p className="text-green-600 font-bold mt-2">رزرو نوبت شما با موفقیت انجام شد</p>
        </div>
        <div className="mt-4 text-right text-gray-700">
          <p className="border-b py-2"><strong>زمان نوبت:</strong> ۱۳ آبان ۱۴۰۳ ساعت ۱۶:۰۰</p>
          <p className="border-b py-2"><strong>کد پیگیری:</strong> ۲۱۴۵۷</p>
          <p className="border-b py-2"><strong>نوع نوبت:</strong> حضوری</p>
          <p className="border-b py-2"><strong>آدرس:</strong> تهران، سعادت آباد، سرو غربی، خیابان ۱۰ پلاک</p>
          <p className="py-2"><strong>شماره تماس:</strong> ۰۲۱-۸۸۷۲۱۷۴۰</p>
        </div>
        <div className="flex flex-col space-y-2 mt-4">
          <button className="w-full">مشاهده در نقشه</button>
          <button className="w-full bg-blue-600 text-white">نوبت‌های من</button>
        </div>
      </div>
    </div>
  )
}

export default ReceiptAppointment
