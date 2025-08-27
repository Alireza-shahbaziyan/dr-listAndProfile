import { Info } from "lucide-react"


const DoctorExpertiseHeader = () => {
  return (
    <div className="items-center justify-between gap-2 mb-6 md:flex hidden">
    <div className="flex items-center gap-2 px-10">
      <Info className="w-5 h-5 text-text-secondary" />
      <p className="text-sm text-text-secondary mr-2">
        سوابق درمانی نشان می‌دهد که دکتر رضا فرجی بیشتر در حوزه‌های زیر فعالیت می‌کند.
      </p>
    </div>
    <h2 className="text-sm text-text-secondary ml-10">تجربه پزشک</h2>
  </div>
  )
}

export default DoctorExpertiseHeader