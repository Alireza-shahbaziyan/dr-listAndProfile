import {  AlertCircle, ThumbsUp, ThumbsDown  } from 'lucide-react';
import Tag from './Tag';
import layer1 from '@/assets/ai-logo/Blob4.svg'
import layer2 from '@/assets/ai-logo/Blob5.svg'
import layer3 from '@/assets/ai-logo/Generate B.svg'

const AIButtonContent = () => {
    return (
        <div dir='rtl' className='h-[70vh] text-text-primary p-2 flex flex-col gap-4'>
            <div className='flex gap-2 items-center'>
                <div className='relative'>
                    <div className="relative w-12 h-12 ">
                        <img src={layer1} alt="Layer1" className='absolute left-0 w-10 h-full object-contain' />
                        <img src={layer2} alt="Layer2" className='absolute left-0 w-10 h-full object-contain' />
                        <img src={layer3} alt="Layer3" className='absolute left-2 w-5 h-full object-contain' />
                    </div>
                </div>
                <div>
                    <p>خلاصه دیدگاه کاربران</p>
                    <p className='text-xs text-text-secondary'>تولید شده توسط هوش مصنوعی</p>
                </div>
            </div>
            <p className='text-start text-sm py-2 leading-6'>دکتر رضا یکی از پزشکان برجسته‌ای است که توانایی‌های بالینی و حرفه‌ای‌اش همواره مورد تحسین بیماران و همکارانش قرار گرفته است. او با داشتن دانش گسترده و به‌روز در زمینه تخصص خود، توانسته است به‌طور مؤثری بیماری‌ها را تشخیص داده و درمان‌های موثری برای بیماران خود ارائه دهد.</p>

            {/* Rows */}
            <div className="flex flex-wrap gap-2">
                <Tag text="تشخیص قوی" type="success" />
                <Tag text="مهارت زیاد" type="success" />
                <Tag text="تشخیص قوی" type="success" />
                <Tag text="مهارت زیاد" type="success" />
                <Tag text="خوش اخلاق" type="error" />
            </div>

            {/* Caution */}
            <div className="text-text-secondary text-sm flex items-center gap-2 py-2">
                <AlertCircle className="w-4 h-4" />
                این دیدگاه ممکن است دقیق نباشد
            </div>

            {/* Helpful? */}
            <div className="flex items-center gap-3 text-white text-sm">
                <span>آیا مفید بود؟</span>
                <ThumbsUp className="w-5 h-5 cursor-pointer hover:text-green-400" />
                <ThumbsDown className="w-5 h-5 cursor-pointer hover:text-red-400" />
            </div>
        </div>
    )
}

export default AIButtonContent