import { useState } from "react";
import ModalCmp from '../../../utils/Modal'

const service =  [
  {
    "id": 1,
    "item": "جراحی بینی"
  },
  {
    "id": 2,
    "item": "لیفت بینی"
  },
  {
    "id": 3,
    "item": "لمینیت دندان"
  },
  {
    "id": 4,
    "item": "پروتز"
  },
  {
    "id": 5,
    "item": "ژل صورت"
  },
  {
    "id": 6,
    "item": "جراحی فک"
  },
  {
    "id": 7,
    "item": "لیفت"
  }
]
const DoctorServices = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");

  // Extract keys dynamically (excluding 'id')
  const getItemLabel = (item) => {
    const keys = Object.keys(item).filter((key) => key !== "id");
    return keys.map((key) => item[key]).join(" - ");
  };
  return (<>
    <div className="w-full mt-1 md:mt-0  flex flex-col py-2 px-4 border-t border-t-background-card">
        <div className="text-sm font-bold my-4">خدمات دریافتی از پزشک</div>
        <button onClick={() => setIsModalOpen(true)} className="py-2 px-4 text-accent-blue-dark border border-accent-blue-dark h-10 w-44 rounded-2xl">انتخاب خدمات</button>
    </div>
    <ModalCmp width='large' isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="">
        <div className="w-full py-2">
          {service.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-2 py-4 border-b border-b-background-card  border-opacity-50">
              <div>{getItemLabel(item)}</div>
              <input
                type="radio"
                name="stateselection"
                value={getItemLabel(item)}
                checked={selectedItem === getItemLabel(item)}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-6 h-6 border-2 border-[#317AF1] checked:bg-[#317AF1] checked:border-[#317AF1] appearance-none rounded-full cursor-pointer"
              />
            </div>
          ))}
        </div>
      </ModalCmp>
  </>
  )
}

export default DoctorServices