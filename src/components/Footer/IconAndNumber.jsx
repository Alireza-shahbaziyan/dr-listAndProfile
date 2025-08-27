import { useState } from "react";
import { CircleChevronLeft, Phone } from "lucide-react";
import icon from "../../assets/ICONv.5.0.1.svg";
import sup from "../../assets/support24.svg";

const IconAndNumber = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="md:col-span-2 flex flex-col gap-5 text-xs">
      <div>
        <div className="flex items-center gap-4 text-xl font-bold py-2">
          <img src={icon} />
          <span className="en-bold">Healifa</span>
        </div>
        <p className="text-text-gray leading-6">
          {expanded
            ? "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می‌باشد."
            : "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است..."}
        </p>
        <button
          className="text-blue-400 mt-4 flex gap-2"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "بستن" : "مشاهده بیشتر"}<CircleChevronLeft size={16} />
        </button>
      </div>

      <div className="text-text-primary font-light">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-accent-blue-dark rounded-full">
            <Phone size={16} />
          </span>
          <span>تلفن پشتیبانی: 0912 - 570 48 50</span>
        </div>
        <div className="flex items-center gap-2 mt-2 mr-4 ">
          
          <img src={sup} />
          
          <span>7 روز هفته، 24 ساعت شبانه روز پاسخگوی شما هستیم</span>
        </div>
      </div>
    </div>
  );
};

export default IconAndNumber;
