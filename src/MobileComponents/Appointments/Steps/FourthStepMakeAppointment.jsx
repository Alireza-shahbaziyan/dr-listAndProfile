import { TickCircle } from "iconsax-reactjs"
import PropTypes from 'prop-types'
const FourthStepMakeAppointment = ({ isReserveInfo }) => {
  return (
    <div className=" flex justify-center p-4 h-full ">

      <div className="flex w-11/12 min-h-[26rem] flex-col justify-between items-center md:text-base text-sm py-2 md:py-2 receiptBackground ">
      <span className="absolute left-1/2  -translate-x-1/2 w-[91%] h-4 bg-background rounded-full -z-50" />

        <div className="flex flex-col items-center justify-between  w-full px-4 py-5 md:py-2">
          <div className="h-12 w-12 bg-[#43BA4F] bg-opacity-50 flex justify-center items-center rounded-full">
            <TickCircle size="32" color="#43BA4F" variant="Bold" />
          </div>
          <div className="text-[#43BA4F] font-bold py-4">رزرو نوبت شما با موفقیت انجام شد</div>
          <svg width={264} height={2} viewBox="0 0 264 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M263 1L1 1.00002" stroke="#DEDEDE" strokeLinecap="round" strokeDasharray="6 6" />
          </svg>
        </div>

        <div className="w-full ">
          <div className="flex justify-between items-center w-full px-4 md:py-1 py-2">
            <div className="text-[#949494]">زمان نوبت</div>
            <div>{isReserveInfo.locationTime}</div>
          </div>
          <div className="flex justify-between items-center w-full px-4 md:py-1 py-2">
            <div className="text-[#949494]">کد پیگیری</div>
            <div>21457</div>
          </div>
          <div className="flex justify-between items-center w-full px-4 md:py-1 py-2">
            <div className="text-[#949494]">نوع نوبت</div>
            <div>{isReserveInfo.type}</div>
          </div>

        </div>
        <svg width={264} height={2} viewBox="0 0 264 2" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M263 1L1 1.00002" stroke="#DEDEDE" strokeLinecap="round" strokeDasharray="6 6" />
        </svg>

        <div className="my-5 px-4 w-full">
          <div className="flex justify-between items-center w-full  py-2">
            <div className="text-[#949494] w-2/5">آدرس</div>
            <div className="">{isReserveInfo.office}</div>
          </div>
          <div className="flex justify-between items-center w-full py-2">
            <div className="text-[#949494] w-2/5">شماره تماس</div>
            <div>021-88721740</div>
          </div>
        </div>


      </div>

    </div>)
}
FourthStepMakeAppointment.propTypes = {
  isReserveInfo: PropTypes.object,
}
export default FourthStepMakeAppointment
