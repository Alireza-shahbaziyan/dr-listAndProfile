const FavoritesTag = () => {
  return (
    <div className="flex  flex-col justify-center">

      <div className="flex flex-col md:justify-between justify-center items-center h-24 mt-1">
        <p className="font-bold p-1 text-sm md:text-lg">دکتر رضا فرجی</p>
        <p className="text-[#949494] font-light text-sm md:text-lg p-1">متخصص پوست</p>
        <p className="text-lightBlue2 bg-[#EDF7FF] rounded-2xl py-1 px-3 text-sm">
          پوشش دهی بیمه
        </p>
      </div>
      <div className="flex  md:my-2 p-1 justify-between text-xs">
        <div className="flex border-l border-[#EEEEEE] hover:border-2 hover:border-LinearGradient3 px-2">
          <svg
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.15327 2.34001L10.3266 4.68668C10.4866 5.01334 10.9133 5.32668 11.2733 5.38668L13.3999 5.74001C14.7599 5.96668 15.0799 6.95334 14.0999 7.92668L12.4466 9.58001C12.1666 9.86001 12.0133 10.4 12.0999 10.7867L12.5733 12.8333C12.9466 14.4533 12.0866 15.08 10.6533 14.2333L8.65994 13.0533C8.29994 12.84 7.70661 12.84 7.33994 13.0533L5.34661 14.2333C3.91994 15.08 3.05327 14.4467 3.42661 12.8333L3.89994 10.7867C3.98661 10.4 3.83327 9.86001 3.55327 9.58001L1.89994 7.92668C0.926606 6.95334 1.23994 5.96668 2.59994 5.74001L4.72661 5.38668C5.07994 5.32668 5.50661 5.01334 5.66661 4.68668L6.83994 2.34001C7.47994 1.06668 8.51994 1.06668 9.15327 2.34001Z"
              fill="#F7D259"
              stroke="#F7D259"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className='text-sm'>۵</p>
        </div>
        <div className="mx-4 text-sm text-[#949494]">امتیاز ۵۳۵ دیدگاه</div>
      </div>
    </div>
  )
}

export default FavoritesTag
