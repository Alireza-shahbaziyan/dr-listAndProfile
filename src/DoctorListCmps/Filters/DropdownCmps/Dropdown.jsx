import { ArrowDown2, ArrowUp2, SearchNormal1 } from 'iconsax-reactjs';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useIsMobile } from '@/utils/useIsMobile';
import DropdownModal from './DropdownModal';

const Dropdown = ({ title, itemsList, onSelect, showSearchInput = false, searchHandler, slug, isOpen, onToggle }) => {

    const [selectItem, setSelectItem] = useState(null);

    const [searchValue, setSearchValue] = useState('');

    const isMobile = useIsMobile();


    // debounce: هر بار searchValue تغییر کرد، با تاخیر اجرا شود
    useEffect(() => {
        const delay = setTimeout(() => {
            if (searchValue.trim() !== '') {
                searchHandler(searchValue, slug);
            }
        }, 300); // ⏱ 300ms delay

        return () => clearTimeout(delay); // پاک‌کردن تایمر قبلی
    }, [searchValue, searchHandler]);


    const handleItemClick = async (item) => {
        await onSelect(item);  // <-- Call parent's handler
        setSelectItem(item.label)
        onToggle()
    };
    // Reset selected item when dropdown closes
    useEffect(() => {
        if (!isOpen) setSearchValue('');
    }, [isOpen]);

    return (
        <div>
            {/* title or select Item */}
            <div className='min-w-24 md:min-w-38 md:h-10 h-8 relative '>
                <div onClick={onToggle}
                    className='w-full h-full rounded-2xl flex justify-around gap-2 items-center bg-accent-purple cursor-pointer py-2 px-4  text-nowrap '>
                    <span className='text-sm md:text-base'>{selectItem ?? title}</span>
                    {!isOpen
                        ? <ArrowDown2 className='w-4 h-4 md:w-6 md:h-6' />
                        : <ArrowUp2 className='w-4 h-4 md:w-6 md:h-6' /> }
                </div>
                {isOpen && !isMobile &&
                    <div>
                        <ul className='hidden md:block absolute md:top-12 left-0 w-full rounded-2xl bg-accent-purple max-h-56 overflow-y-auto hide-scrollbar gap-5 z-50'>
                            {showSearchInput &&
                                <div className='flex items-center justify-end bg-card-bg px-4 py-2 h-10 gap-2 mt-2'>
                                    <span className=''><SearchNormal1 size={16} /></span>

                                    <input type='search' placeholder='جستجو...'
                                        onChange={(e) => setSearchValue(e.target.value)}

                                        className='w-full  bg-card-bg  text-sm  focus:outline-none' />
                                </div>
                            }
                            {
                                itemsList.map((item, index) => (
                                    <li key={index}
                                        onClick={() => handleItemClick(item)}
                                        className='px-4 py-2 hover:bg-background-hover cursor-pointer'>
                                        <span className='text-sm '>{item.label}</span>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>}
            </div>
            {isMobile && <DropdownModal setSearchValue={setSearchValue} showItems={isOpen} showSearchInput={showSearchInput}
             setShowItems={onToggle} itemsList={itemsList}
                selectItem={selectItem} handleItemClick={handleItemClick} />}

        </div>
    )
}

Dropdown.propTypes = {
    title: PropTypes.string,
    itemsList: PropTypes.arrayOf(
        PropTypes.shape({
            something: PropTypes.number,
            label: PropTypes.string.isRequired,
            value: PropTypes.string.isRequired
        })
    ).isRequired,
    onSelect: PropTypes.func.isRequired,
    showSearchInput: PropTypes.bool,
    searchHandler: PropTypes.func,
    slug: PropTypes.string,
    isOpen:PropTypes.bool,
    onToggle:PropTypes.func    
}

export default Dropdown
