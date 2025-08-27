import { Calendar2 } from "iconsax-reactjs"


const NextAppointment = () => {
  return (
      <div className="flex px-4 flex-row md:items-start gap-2 md:justify-between lg:w-64 md:w-48 text-sm">
      <Calendar2 variant="Bold" className="text-accent-blue-dark" size={16}/>
      <span>نزدیک‌ترین نوبت خالی:</span>
      <span>شنبه 19 آبان ساعت 18:00</span>
    </div>
  )
}

export default NextAppointment
