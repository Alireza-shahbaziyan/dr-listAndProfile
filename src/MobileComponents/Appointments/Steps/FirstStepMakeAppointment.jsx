import { Message, Call, Hospital } from 'iconsax-reactjs';
import PropTypes from 'prop-types';

const FirstStepMakeAppointment = ({ isReserveInfo, setIsReserveInfo }) => {
  return (
    <div className='text-text-primary text-sm' dir='rtl'>
      <header>
        
        <p className='py-2 px-4 '>نوع نوبت خود را انتخاب کنید</p>
      </header>
      <div className='w-full flex justify-around items-center p-2'>
        {[
          { type: "حضوری", icon: <Hospital variant="Bold" />, label: "نوبت حضوری" },
          { type: "تلفونی", icon: <Call className='fill-current' />, label: "مشاوره تلفنی" },
          { type: "مشاوره متنی", icon: <Message variant="Bold" />, label: "مشاوره متنی" }
        ].map(({ type, icon, label }) => (
          <div key={type}
            className={`cursor-pointer flex flex-col w-28 h-28 text-center items-center justify-evenly rounded-2xl p-2 border border-background-card hover:border-2 hover:border-accent-blue-dark  ${isReserveInfo.type === type ? 'border-accent-blue-dark text-accent-blue-dark' : ''
              }`}
            onClick={() => setIsReserveInfo({ ...isReserveInfo, type })}
          >
            <span className=''>{icon}</span>
            <div className='text-sm my-2 text-text-primary'>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

FirstStepMakeAppointment.propTypes = {
  isReserveInfo: PropTypes.object,
  setIsReserveInfo: PropTypes.func.isRequired
}

export default FirstStepMakeAppointment
