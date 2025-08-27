import useEmblaCarousel from 'embla-carousel-react'
import doctornameIcon from '@/assets/doctornameIcon.svg'
import start from '@/assets/goldstar.svg'
import thumbsUp from '@/assets/ThumbsUp.svg'
import history from '@/assets/history.svg'
import CalendarCheck from '@/assets/CalendarCheck.svg'

const items = [
  { id: 1, title: "هیلیفاید", icon: <img src={doctornameIcon} alt='ICON' /> },
  { id: 2, title: "4.6 از 536 دیدگاه", icon:<img src={start} alt='ICON' />  },
  { id: 3, title: "۹۹٪ کاربران پیشنهاد می‌کنند", icon: <img src={thumbsUp} className='w-4 h-4' alt='ICON' />  },
  { id: 4, title: "12 سال سابقه", icon: <img src={history} className='w-4 h-4' alt='ICON' /> },
  { id: 5, title: "۵۶۶ نوبت موفق", icon: <img src={CalendarCheck} className='w-4 h-4' alt='ICON' />  },
]

const EmblaCarousel = () => {
  const [emblaRef] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    direction: 'rtl',
    loop: false,
  })

  return (
    <section className="embla w-full" dir="rtl">
      <div className="overflow-hidden " ref={emblaRef}>
          <div className="flex items-center whitespace-nowrap px-4 gap-8 py-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-center gap-2 text-sm"
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="shrink-0">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EmblaCarousel
