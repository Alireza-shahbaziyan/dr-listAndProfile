
import { useState } from "react";
import { Like1, Dislike, TickCircle, InfoCircle, Smileys, Timer, Health, Crown1, Gallery, CloseCircle } from "iconsax-reactjs";

const SecondStepEdit = ({s}) => {

  const [recommend, setRecommend] = useState(true);
  const [attributes, setAttributes] = useState([]);
  const [image, setImage] = useState("https://gluroo.com/wp-content/uploads/2023/05/insulin-faqs-2.jpg");

  const toggleAttribute = (attr) => {
    setAttributes((prev) =>
      prev.includes(attr) ? prev.filter((item) => item !== attr) : [...prev, attr]
    );
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex justify-between flex-col h-full md:h-auto w-full text-text-primary">
      <div className="p-4">
        <h2 className="text-sm md: text-center my-4 md:my-1 font-semibold ">آیا این پزشک را به سایرین پیشنهاد می‌کنید؟ *</h2>

        <div className="flex gap-3 mb-4 md:mb-2">
          <button
            className={`flex-1 flex  items-center justify-center py-2 px-3 border rounded-2xl text-sm font-semibold 
          ${recommend === true ? "text-[#43BA4F] border-[#43BA4F]" : "text-[#B9B9B9] border-[#B9B9B9] "}`}
            onClick={() => setRecommend(true)}
          >
            پیشنهاد می‌کنم
            <Like1 size="20" className="mx-2" />
          </button>
          <button
            className={`flex-1 flex  items-center justify-center py-2 px-3 border rounded-2xl text-sm font-semibold 
          ${recommend === false ? "text-[#43BA4F] border-[#43BA4F]" : "text-[#B9B9B9] border-[#B9B9B9]"}`}
            onClick={() => setRecommend(false)}
          >
            پیشنهاد نمی‌کنم
            <Dislike size="20" className="mx-2" />
          </button>
        </div>
        <div className="w-full md:overflow-scroll md:h-48 border-t border-background-card py-2">

          <h3 className="inline text-md font-semibold text-text-primary mb-2">ارزیابی پزشک</h3>
          <p className="inline text-xs text-gray-400 mb-2"> (هر کدام از صفات مورد تاییدتان را لمس کنید)</p>

          <div className="grid grid-cols-2 gap-2 mb-4 border-b border-b-background-card py-2">
            {[
              { label: "خوش برخورد", icon: <Smileys size="18" variant="Bold" />, color: "text-lightBlue2 border-lightBlue2" },
              { label: "وقت شناس", icon: <Timer size="18" variant="Bold" />, color: "text-darkRed border-darkRed" },
              { label: "پیگیری مناسب", icon: <Health size="18" variant="Bold" />, color: "text-[#43BA4F] border-[#43BA4F]" },
              { label: "پاسخ‌دهی دقیق", icon: <TickCircle size="18" variant="Bold" />, color: "text-[#43BA4F] border-[#43BA4F]" },
              { label: "ماهر", icon: <Crown1 size="18" variant="Bold" />, color: "text-[#F7D259] border-[#F7D259]" },
            ].map((attr) => (
              <button
                key={attr.label}
                className={`flex items-center gap-1 px-4 py-3 w-36   border rounded-full text-sm font-semibold 
              ${attributes.includes(attr.label) ? attr.color : "text-text-primary border-background-card"}`}
                onClick={() => toggleAttribute(attr.label)}
              >
                {attr.icon} {attr.label}
              </button>
            ))}
          </div>

          <div className="border border-dashed border-accent-blue-dark rounded-2xl p-4 w-full h-36 text-center relative">
            <label className="cursor-pointer">
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              <div className="flex flex-col items-center text-accent-blue-dark justify-center">
                <Gallery size="32" className=" mb-2" variant="Bold" />
                <span className="text-sm  font-bold my-2">آپلود عکس</span>
                <p className="text-xs text-gray-500">حداکثر حجم عکس ۲ مگابایت</p>
              </div>
            </label>
          </div>
          <p className="text-xs text-gray-500 flex items-center mt-3 text-LinearGradient3">
            <InfoCircle size="18" variant="Bold" className="ml-1 " />
            تصاویر ارسالی شما در تصمیم‌گیری بسیاری از کاربران تأثیر دارد
          </p>
          {image && (
            <div className="bottom-2 right-10 w-12 h-12 my-5 flex items-center">
              <img src={image} alt="uploaded" className="rounded-lg object-cover w-full h-full" />
              <button
                className=" text-white rounded-full p-1"
                onClick={() => setImage(null)}
              >
                <CloseCircle size="24" color="#DF5151" variant="Bold" />
              </button>
            </div>
          )}

        </div>
      </div>
      <div className="w-full flex flex-col justify-center items-center">
        <div className="bg-blue-600 py-3 rounded-2xl w-11/12 h-14  text-text-primary text-center">ثبت دیدگاه</div>
        <p className="text-xs text-text-secondary mt-4">ثبت دیدگاه به معنی موافقت با <span className="text-accent-blue-dark">قوانین انتشار هیلیفا</span> است.</p>
      </div>
    </div>
  );
};

export default SecondStepEdit;
