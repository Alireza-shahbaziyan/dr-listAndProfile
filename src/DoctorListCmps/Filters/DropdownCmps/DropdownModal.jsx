import ModalCmp from '@/utils/Modal'
import { SearchNormal1 } from 'iconsax-reactjs';
import PropTypes from 'prop-types';


const DropdownModal = ({setSearchValue,showSearchInput,showItems,setShowItems,itemsList,selectItem,handleItemClick}) => {
  return (
  <>
    <ModalCmp
                    isOpen={showItems}
                    onClose={setShowItems}
                >
                    <div className=" max-h-[50vh] overflow-y-scroll hide-scrollbar">
                    {showSearchInput &&
                                <div className='flex items-center justify-end bg-background px-4 py-2 h-10 gap-2 mt-2 rounded-lg'>
                                    <span className=''><SearchNormal1 size={16} /></span>

                                    <input type='search' placeholder='جستجو...'
                                        onChange={(e) => setSearchValue(e.target.value)}

                                        className='w-full  bg-background  text-sm  focus:outline-none' />
                                </div>
                        }
                        {
                            itemsList.map((item, index) => (
                                <div key={index}
                                    onClick={() => handleItemClick(item)}
                                    className='px-4 py-4 border-b  border-background-card
                                      flex justify-between items-center hover:bg-background-hover cursor-pointer
                                      '>
                                    <span className='text-sm md:text-base'>{item.label}</span>
                                    <span className="w-7 h-7 rounded-full border-2 border-accent-blue-light flex items-center justify-center">
                                        {selectItem === item.label && (
                                            <span className="w-5 h-5 rounded-full bg-accent-blue-light"></span>
                                        )}
                                    </span>
                                </div>
                            ))
                        }
                    </div>
                </ModalCmp>
                </>
  )
}

DropdownModal.propTypes = {
    showItems: PropTypes.bool.isRequired,
    setShowItems: PropTypes.func.isRequired,
    itemsList: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            value: PropTypes.string.isRequired
        })
    ).isRequired,
    selectItem: PropTypes.string,
    handleItemClick: PropTypes.func.isRequired,
    showSearchInput:PropTypes.bool,
    setSearchValue:PropTypes.func
}
export default DropdownModal
