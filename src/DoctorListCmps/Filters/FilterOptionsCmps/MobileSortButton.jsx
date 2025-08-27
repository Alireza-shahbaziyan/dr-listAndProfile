import { Setting4, Sort } from "iconsax-reactjs";
import { useEffect, useState } from "react";
import ModalCmp from '@/utils/Modal';
import { useDispatch } from "react-redux";
import { sortCurrentDoctorsByScore } from '@/app/features/slices/doctorsSlice';

const MobileSortButton = () => {
  const dispatch = useDispatch();

  const itemsList = [
    { id: '0', label: 'محبوب ترین', action: () => {} },
    { id: '1', label: 'بالاترین امتیاز', action: () => dispatch(sortCurrentDoctorsByScore({ direction: 'desc' })) },
    { id: '2', label: 'جدیدترین', action: () => {} },
    { id: '3', label: 'بیشترین نوبت', action: () => {} },
  ];

  const [showSortItems, setShowSortItems] = useState(false);
  const [selectItem, setSelectItem] = useState(null);

  useEffect(() => {
    console.log('showSortItems :', showSortItems);
  }, [showSortItems]);

  const handleItemClick = (item) => {
    setSelectItem(item.label);
    item.action(); // update doctors list
    setShowSortItems(false); // Close Modal 
  };

  return (
    <>
      <div
        onClick={() => setShowSortItems(true)}
        className="md:hidden py-2 px-4 rounded-2xl border h-10 flex items-center gap-1 cursor-pointer"
      >
        <Sort size={16} />
        <span className="text-xs">محبوب ترین ها</span>
      </div>
      <div className="md:hidden py-2 px-4 rounded-2xl border h-10 flex items-center gap-1 cursor-pointer">
        <Setting4 size={16} />
        <span className="text-xs">فیلترها</span>
      </div>
      <ModalCmp
        isOpen={showSortItems}
        onClose={() => setShowSortItems(false)}
      >
        <div className="max-h-[50vh] overflow-y-scroll hide-scrollbar">
          {itemsList.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item)}
              className="px-4 py-4 border-b border-background-card flex justify-between items-center cursor-pointer"
            >
              <span className="text-sm md:text-base">{item.label}</span>
              <span className="w-7 h-7 rounded-full border-2 border-accent-blue-light flex items-center justify-center">
                {selectItem === item.label && (
                  <span className="w-5 h-5 rounded-full bg-accent-blue-light"></span>
                )}
              </span>
            </div>
          ))}
        </div>
      </ModalCmp>
    </>
  );
};

export default MobileSortButton;
