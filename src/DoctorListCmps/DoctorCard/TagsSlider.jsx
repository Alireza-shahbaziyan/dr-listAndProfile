import { Like1, MedalStar, SecurityTime, Star } from "iconsax-reactjs";
import useEmblaCarousel from "embla-carousel-react";
import start from '@/assets/starsun.svg'
import healifaicon from '@/assets/doctornameIcon.svg'
const stats = [
  { label: "۵۶۶ نوبت موفق", Icon: MedalStar, iconProps: { size: 24, color: "#42A5F5" } },
  { label: "۱۲ سال سابقه", Icon: SecurityTime, iconProps: { size: 24, color: "#EF5350" } },
  { label: "۹۹٪ کاربران پیشنهاد می‌کنند", Icon: Like1, iconProps: { size: 24, color: "#66BB6A" } },
  // score is dynamic, so we’ll inject it below
];

const TagsSlider = ({ showMap, score = 0 }) => {
  const [emblaRef] = useEmblaCarousel({ align: "start", dragFree: true });

  const sizeClasses = showMap ? "text-xs py-3" : "md:text-sm py-2";

  return (
    <div
      ref={emblaRef}
      dir="ltr"
      className={`embla overflow-hidden w-full bg-card-bg text-xs `}
    >
      <div
        className={`embla__container flex items-center gap-x-4 md:flex md:justify-around  md:bg-card-bg text-center ${sizeClasses}`}
      >
        {stats.map(({ label, Icon, iconProps }) => (
          <div
            key={label}
            className="embla__slide flex-shrink-0 flex items-center gap-2 font-bold"
          >
            <span>{label}</span>
            <Icon variant="Bold" {...iconProps} />
          </div>
        ))}

        {/* dynamic score slide */}
        <div className="embla__slide flex-shrink-0 flex items-center font-bold">
            از 536 دیدگاه       
          <span className="">{score}  </span>
          <img src={start} className=""/>
        </div>

        {/* gradient “هیلیفاید” */}
        <div className="embla__slide flex-shrink-0 flex items-center gap-2 font-bold">
          <span className="bg-clip-text text-transparent bg-gradient-to-l from-accent-blue-dark to-background-hover">
            هیلیفاید
          </span>
          <img src={healifaicon}/>
        </div>
      </div>
    </div>
  );
};

export default TagsSlider;
