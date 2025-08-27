import { Star1 } from "iconsax-reactjs"
import { useState } from "react";
const Points = () => {
  const [rating, setRating] = useState(0);
  return (
    <div className="flex flex-col w-full justify-center items-center mt-5 md:mt-0">
      <div className="text-sm font-bold my-4 md:my-1">امتیاز ثبت شده *</div>
      <div className="w-10/12 md:px-4 flex justify-between">
      {[1, 2, 3, 4, 5].map((num) =>(
        <div key={num} className="flex flex-col items-center">
          <Star1
          
          color="#f7d259"
          variant={num <= rating ? "Bold" : "Outline"}
          onClick={() => setRating(num)}
          className="cursor-pointer"
        />
        <span className="py-2">{num}</span>
        </div>
      ))}   
      </div>
    </div>
  )
}

export default Points