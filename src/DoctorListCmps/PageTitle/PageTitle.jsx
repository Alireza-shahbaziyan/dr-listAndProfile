import { useSelector } from "react-redux";

const PageTitle = () => {
  const count = useSelector(state=>state.doctors.count)
  const meta = useSelector((state) => state.doctors.meta);
  
  return (
    <div className='md:px-10 px-4 md:pb-8 pt-2 md:bg-primary  text-xs'>
      <div className='flex gap-2 text-sm md:mb-6 mb-2 text-text-secondary'>
        <p>هیلیفا</p>
        <span>{'>'}</span>
        <p>پزشکان</p>
        <span>{'>'}</span>
        <p className='text-text-primary font-bold'>دکترهای عمومی</p>
      </div>

      <div className=' text-text-gray md:text-base md:text-text-primary'>{count} نتیجه یافت شده برای</div>
      <div className='md:text-2xl text-lg py-2 font-bold'>{meta.h1}</div>
    </div>
  );
};


export default PageTitle;

