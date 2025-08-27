import { Map1 } from "iconsax-reactjs"
import ModalCmp from '@/utils/Modal'
import { useState } from "react";

const DoctorsListMap = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const modalMapHandler=()=>setIsModalOpen(true);

    return (
        <>
            <div className='w-full px-4 py-4 md:hidden'>
                <button onClick={()=>modalMapHandler} className='show-map-button-bg w-full py-2 px-2 rounded-2xl h-12 flex items-center gap-2 justify-center border'>
                    <Map1 className='text-accent-blue' variant='Bold' />
                    <span className='font-bold'>نمایش روی نقشه</span>
                </button>
            </div>
            <ModalCmp
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="My Custom Modal"
            >
                <div>
                    <h3>This is some content inside the modal.</h3>
                    <p>You can place anything you want inside the modal here.</p>
                </div>
            </ModalCmp>

        </>
    )
}

export default DoctorsListMap
