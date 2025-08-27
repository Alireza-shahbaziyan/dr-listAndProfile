

const ReserveButton = ({showMap}) => {
  return (
    <div className={`px-4 mb-3 py-2 flex md:flex-col flex-col-reverse w-full md:w-auto items-center  gap-3 md:items-start ${showMap ? 'md:items-end' : 'md:items-start'}`}>
    {/* دکمه رزرو نوبت */}
    <button className={` h-12 bg-accent-blue-dark rounded-2xl font-medium text-base 
      ${showMap ? 'lg:w-32 md:w-24 w-20' : 'flex items-center justify-center lg:w-64 md:w-48 w-full '}
      `}>
      رزرو نوبت
    </button>
  </div>
  )
}

export default ReserveButton
