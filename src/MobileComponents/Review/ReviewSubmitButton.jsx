
import PropTypes from 'prop-types'

const ReviewSubmitButton = ({setmainModalSize,setselectItem}) => {
    const changestatus=(setmainModalSize,setselectItem)=>{
        setmainModalSize(true);
        setselectItem(4.5);
    }
  return (
    <div className='absolute bottom-0 w-full left-0 flex items-center justify-center bg-card-bg  py-2'>
        <button onClick={()=>changestatus(setmainModalSize,setselectItem)} className='border border-accent-blue-dark h-14 w-10/12 rounded-2xl text-accent-blue-dark hover:text-text-primary hover:bg-accent-blue-dark focus:bg-accent-blue-dark focus:text-text-primary'>
        ثبت دیدگاه
        </button>
    </div>
  )
}

ReviewSubmitButton.propTypes = {
    setselectItem:PropTypes.func.isRequired,
    setmainModalSize:PropTypes.func.isRequired
}

export default ReviewSubmitButton
