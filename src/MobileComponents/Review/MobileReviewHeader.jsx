// import React, { useState } from 'react'
import PropTypes from 'prop-types'
import ModalCmp from '@/utils/Modal';

const MobileReviewHeader = ({props}) => {
  // const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className=' flex flex-col justify-center items-center gap-4 text-text-primary py-2 '>
        <p className='text-sm pt-2'>دیدگاه خود را در مورد این پزشک ثبت کنید</p>
        <button className='py-2 px-4 h-10 w-64 text-accent-blue-light border border-accent-blue-light rounded-2xl'>ثبت دیدگاه</button>
      </div>
    </>
  )
}

MobileReviewHeader.propTypes = {

}

export default MobileReviewHeader
