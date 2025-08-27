import { Phone } from "lucide-react"

import telegram from "../../assets/telegram.svg";
import whatsapp from "../../assets/whatsapp.svg";
import youtube from "../../assets/youtube.svg";



const SupportSocialMedia = () => {
    return (

        <div className="flex flex-col justify-between items-start  gap-6">
         
            <div className="flex flex-col items-center text-text-primary gap-4 w-full justify-center">
                <h6 className="font-bold ">ما را در شبکه‌های اجتماعی دنبال کنید</h6>
                <div className="flex gap-x-2">
                    <img src={telegram} />
                    <img src={whatsapp} />
                    <img src={youtube} />
                    
                    
                </div>
            </div>
        </div>
    )
}

export default SupportSocialMedia