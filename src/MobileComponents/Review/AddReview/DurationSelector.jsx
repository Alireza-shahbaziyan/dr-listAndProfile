import { useState } from "react";
import { ArrowDown2, ArrowUp2 } from "iconsax-reactjs";
import SimpleDropdown from "./SimpleDropdown";

const DurationSelector = () => {
  const [days, setDays] = useState(1);

  const increase = () => setDays((prev) => Math.min(prev + 1, 3));
  const decrease = () => setDays((prev) => Math.max(prev - 1, 1));

  const formatNumber = (num) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <div className="relative">
      <div className="font-bold px-4">دوره نقاهت</div>
      <div className="flex items-center py-5 md:py-1 px-4 w-full h-full">
        {/* <select className="bg-background-card py-2 px-4 w-20 h-12 md:h-auto rounded-2xl">
          <option value="1" className="">
            روز
          </option>
        </select> */}
          <SimpleDropdown/>
        <div className="mx-4 flex">
          <div className="py-2 px-4 rounded-2xl h-11 w-16 text-center bg-background-card">
            {formatNumber(days)}
          </div>
          <div className="px-2 h-11 flex flex-col justify-between">
            <ArrowUp2
              size="16"
              className="bg-background-card cursor-pointer"
              onClick={increase}
            />
            <ArrowDown2
              size="16"
              className="bg-background-card cursor-pointer"
              onClick={decrease}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DurationSelector;
