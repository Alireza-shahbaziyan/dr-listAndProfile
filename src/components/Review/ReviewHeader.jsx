import PropTypes from 'prop-types'
import { Setting4, Sort } from 'iconsax-reactjs'
import ModalCmp from '@/utils/Modal';
import { useState } from 'react';


const sortItems = [
    { id: 0, title: "جدید‌ترین" },
    { id: 1, title: "قدیمی‌ترین" },
    { id: 2, title: "مفید‌ترین" },
]

const aestheticskills = [
    { id: 1, title: "پوست و مو" },
    { id: 2, title: "جراحی پلاستیک" },
    { id: 3, title: "تزریق بوتاکس" },
    { id: 4, title: "تزریق ژل و فیلر" },
    { id: 5, title: "لیزر موهای زائد" },
    { id: 6, title: "میکرونیدلینگ" },
    { id: 7, title: "پاکسازی پوست" },
    { id: 8, title: "لیفت صورت با نخ" },
    { id: 9, title: "هایفوتراپی" },
    { id: 10, title: "کربوکسی تراپی" },
    { id: 11, title: "مزوتراپی" },
    { id: 12, title: "آر اف فرکشنال" },
    { id: 13, title: "جوانسازی پوست" },
    { id: 14, title: "پی آر پی (PRP)" },
    { id: 15, title: "لیزر فرکشنال" },
    { id: 16, title: "درمان لک و جای جوش" }
  ];
const ReviewHeader = ({ visibleReviews }) => {
    const [isModalSort, setIsModalSort] = useState(false);
    const [isModalSetting4, setIsModalSetting4] = useState(false);
    const [selectedItem, setSelectedItem] = useState("جدید‌ترین");
    const [selectedaestheticskills, setSelectedaestheticskills] = useState("مزوتراپی");

    // Extract keys dynamically (excluding 'id')
    const getItemLabel = (item) => {
        const keys = Object.keys(item).filter((key) => key !== "id");
        return keys.map((key) => item[key]).join(" - ");
    };


    return (
        <div className="lg:hidden flex justify-between items-center px-6 py-2 text-text-primary ">
            <div className="flex gap-2 text-sm">
                <span>دیدگاه</span>
                <span>{visibleReviews}</span>
            </div>
            <div className="flex gap-2 ">
                <span onClick={() => setIsModalSetting4(true)}><Setting4 size="24" /></span>
                <span onClick={() => setIsModalSort(true)}><Sort size="24" /></span>
            </div>
            {/* sort modal */}
            <ModalCmp
                isOpen={isModalSort}
                onClose={() => setIsModalSort(false)}

            >
                <div className='p-2 ' dir='rtl'>
                    {sortItems.map((item) => (
                        <div key={item.id} className="flex text-text-primary items-center justify-between gap-2 py-4 border-b border-background-card  border-opacity-50">
                            <div>{getItemLabel(item)}</div>
                            <input
                                type="radio"
                                name="stateselection"
                                value={getItemLabel(item)}
                                checked={selectedItem === getItemLabel(item)}
                                onChange={(e) => setSelectedItem(e.target.value)}
                                className="w-6 h-6 border-2 border-accent-blue-light checked:bg-accent-blue-light checked:border-accent-blue-light appearance-none rounded-full cursor-pointer"
                            />
                        </div>
                    ))}
                </div>
            </ModalCmp>
            {/* sort setting4 */}
            <ModalCmp
                isOpen={isModalSetting4}
                onClose={() => setIsModalSetting4(false)}
            >
                <div className='p-2 ' dir='rtl'>
                    {aestheticskills.map((item) => (
                        <div key={item.id} className="flex text-text-primary items-center justify-between gap-2 py-4 border-b border-background-card  border-opacity-50">
                            <div>{getItemLabel(item)}</div>
                            <input
                                type="radio"
                                name="stateselection"
                                value={getItemLabel(item)}
                                checked={selectedaestheticskills === getItemLabel(item)}
                                onChange={(e) => setSelectedaestheticskills(e.target.value)}
                                className="w-6 h-6 border-2 border-accent-blue-light checked:bg-accent-blue-light checked:border-accent-blue-light appearance-none rounded-full cursor-pointer"
                            />
                        </div>
                    ))}
                </div> 
            </ModalCmp>
        </div>
    )
}

ReviewHeader.propTypes = {
    visibleReviews: PropTypes.number
}

export default ReviewHeader
