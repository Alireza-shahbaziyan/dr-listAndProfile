import clsx from 'clsx';
import useEmblaCarousel from 'embla-carousel-react'
import PropTypes from "prop-types";

const items = [
  { id: 1, title: "درباره" },
  { id: 2, title: "آدرس" },
  { id: 3, title: "خدمات" },
  { id: 4, title: "دیدگاه‌ها" },
  { id: 5, title: "بیمه‌ها" },
  { id: 6, title: "برچسب‌ها" },
]

const EmblaCarousel = ({selectItem,setselectItem}) => {
  const [emblaRef] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    direction: 'rtl',
    loop: false,
  })

  return (
    <div className='w-full p-1 bg-secondary rounded-3xl '>
      <section className="embla w-full" dir="rtl">
        <div className="overflow-hidden " ref={emblaRef}>
          <div className="flex items-center whitespace-nowrap gap-10 ">
            {items.map((item) => (
              <div
              onClick={()=>setselectItem(item.id)}
                key={item.id}
                className={clsx("flex items-center justify-center text-sm w-full rounded-3xl px-4 py-3",item.id===selectItem&&'text-text-primary bg-card-bg font-bold ')}
              >
                <span className="shrink-0">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

EmblaCarousel.propTypes={
  selectItem:PropTypes.number,
  setselectItem:PropTypes.func,
}
export default EmblaCarousel
