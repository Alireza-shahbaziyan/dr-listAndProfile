import { useState } from "react";
import { ListFilter } from "lucide-react";
import Modal from '../../utils/Modal';
import SelectedTag from "./SelectedTag";

function QuestionHeaderFilters() {
  const [activeSort, setActiveSort] = useState("جدیدترین");
  const [showServices, setShowServices] = useState(false);
  const [selectedService, setSelectedService] = useState("همه خدمات");
  const [AddQuestion, setAddQuestion] = useState(false);
  const [showServicesForAddQuestion, setShowServicesForAddQuestion] = useState(false);
  const [selectedServicesForAddQuestion, setSelectedServicesForAddQuestion] = useState("");



  const sortOptions = ["جدیدترین", "بیشترین پاسخ"];
  const services = ["همه خدمات", "جراحی قلب", "پیوند قلب", "هیپرکلسترولمی", "جراحی آنوریسم آئورت"];

  return (
    <>
      <div className="py-2 px-4 flex justify-between">
        <div className="py-2 rounded-t-3xl w-full flex justify-between items-center" dir="rtl">
          <div className="flex flex-wrap items-center gap-4">

            {/* خدمات */}
            <SelectedTag set={setShowServices} show={showServices}
              services={services} selected={selectedService} setSelected={setSelectedService}
              showServices={showServices} key={1} width={'w-[200px]'} showNumber={true} />
            {/* مرتب‌سازی */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <ListFilter />
                <span className="text-text-primary">مرتب سازی :</span>
              </div>

              <div className="flex gap-2">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    className={`text-sm transition-colors ${activeSort === option
                      ? "text-accent-blue"
                      : "text-text-secondary hover:text-text-primary"
                      }`}
                    onClick={() => setActiveSort(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

          </div>
          <button onClick={() => setAddQuestion(true)} className="h-12 w-72 border rounded-2xl border-accent-blue-light text-accent-blue-light
            hover:bg-accent-blue-light hover:text-text-primary ring-white focus:ring-2
            focus:bg-accent-blue-light focus:text-text-primary
            ">ثبت پرسش</button>
        </div>
      </div>
      <Modal
        isOpen={AddQuestion}
        onClose={() => setAddQuestion(false)}
        title="ثبت پرسش"
        className={'bg-background-card rounded-2xl'}
        width={'xlarge'}
      >
        <div className="flex flex-col gap-4 w-full">
          <div className="shadow-md">
            <p className="pb-2">خدمات مرتبط با پرسش </p>
            <SelectedTag set={setShowServicesForAddQuestion} show={showServicesForAddQuestion}
              services={services} selected={selectedServicesForAddQuestion} setSelected={setSelectedServicesForAddQuestion}
              showServices={showServicesForAddQuestion} key={1} width={'w-full'} />
          </div>

          <div>
            <p className="py-2">متن دیدگاه </p>
            <textarea placeholder="متن پرسش خود را بنویسید..."
              className="w-full h-28 shadow-md rounded-2xl p-4 bg-accent-purple focus:outline-none resize-none text-text-gray"> </textarea>
          </div>

          <div className="px-4">
          <button className="w-full shadow-xl bg-accent-blue-light py-2 px-4 rounded-2xl h-14 mt-6">ثبت پرسش</button>
          <p className="text-xs w-full text-center py-3 text-text-gray">ثبت پرسش به معنی موافقت با <span className="text-accent-blue">قوانین انتشار هیلیفا</span> است.</p>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default QuestionHeaderFilters;
