import noresult from '@/assets/noresult.png'

const NoDoctorsFound = () => (
  <div className="flex flex-col items-center justify-center h-full gap-4">
    <img src={noresult} alt="noresult" className="lg:w-56 w-24 h-auto object-contain" />
      <p className="text-text-neutral text-lg font-bold">متاسفانه پزشکی یافت نشد!</p>
  </div>
  );
  
  export default NoDoctorsFound;
  