import { useState } from 'react'
const AnonymusToggle = () => {
  const [anonymous, setAnonymous] = useState(false)
  return (
    <div className="flex justify-between items-center px-4 py-4 mt-1 border-y border-y-background-card">
    <div className='text-sm'>ثبت دیدگاه بصورت ناشناس</div>
    <div>
      <button
        onClick={() => setAnonymous(!anonymous)}
        className={`relative w-12 h-6 flex items-center  rounded-full p-1 transition-all duration-300 ${anonymous ? "bg-[#B9B9B9]" : "bg-accent-blue-dark"
          }`}
      >
        <div
          className={`w-5 h-5 rounded-full shadow-md transform bg-text-primary transition-all ${anonymous ? "-translate-x-6" : "translate-x-0"
            }`}
        ></div>
      </button>
    </div>
  </div>
  )
}

export default AnonymusToggle