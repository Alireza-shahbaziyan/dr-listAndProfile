import { useState } from "react";
import PropTypes from "prop-types";
import huobitoken from "../../assets/huobi-token-(ht).svg";
import doctorImage1 from "../../assets/doctor.png";
import doctorImage2 from "../../assets/doctorimage2.png";
import doctorImage3 from "../../assets/doctorimage2.png";
import { CircleChevronDown, CircleChevronUp} from "lucide-react";

const doctorImages = [doctorImage1, doctorImage2, doctorImage3];

const QuestionsDocterItem = ({ name, allAnswers }) => {
    const [showMore, setShowMore] = useState(false);

    const firstAnswer = allAnswers[0];
    const otherAnswers = allAnswers.slice(1);

    // برای جواب اول عکس اول (index 0) رو انتخاب می‌کنیم
    const getDoctorImage = (index) => doctorImages[index % doctorImages.length];

    return (
        <div className="bg-card-bg my-8 rounded-2xl p-10 ">
            <div className="py-4 border-b border-b-accent-purple">
                <p className="text-text-primary font-semibold text-base">
                    <span className="text-text-neutral font-normal">پرسش {name}</span> : چگونه از پوست خود مراقبت کنیم؟
                </p>
            </div>

            {/*  First answer  */}
            <div className="py-4 flex items-center">
                <div>
                    <img
                        src={getDoctorImage(0)}
                        alt="DOCTOR"
                        className="w-12 h-12 rounded-lg"
                    />
                </div>
                <div className="px-4 w-full">
                    <div className="flex justify-between items-center font-bold text-sm py-1">
                        پاسخ دکتر {firstAnswer.doctor}:
                        <div className="font-normal">{firstAnswer.date}</div>
                    </div>
                    <div className="relative flex justify-between items-center py-1 text-base ">
                        {firstAnswer.text}
                        <div className={`text-sm flex ${!showMore && ' absolute -bottom-5 left-0' }`}>
                            <span className="px-2">{firstAnswer.likes}</span>
                            <img src={huobitoken} alt="fire" className="" />
                        </div>
                    </div>
                </div>
            </div>

            {/* more answers */}
            {showMore &&
                otherAnswers.map((ans, idx) => (
                    <div
                        key={ans.id}
                        className="py-4 flex items-center  border-t-accent-purple mt-4"
                    >
                        <div>
                            <img
                                src={getDoctorImage(idx + 1)} // اینجا +1 چون جواب اول index 0 بود
                                alt="DOCTOR"
                                className="w-12 h-12 rounded-lg"
                            />
                        </div>
                        <div className="px-4 w-full">
                            <div className="flex justify-between items-center font-bold text-sm py-1">
                                پاسخ دکتر {ans.doctor}:
                                <div className="font-normal">{ans.date}</div>
                            </div>
                            <div className="flex justify-between items-center py-1 text-base">
                                {ans.text}
                                <div className="text-sm flex">
                                    <span className="px-2">{ans.likes}</span>
                                    <img src={huobitoken} alt="fire" className="" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            {otherAnswers.length > 0 && (
                <div
                    onClick={() => setShowMore(!showMore)}
                    className="mt-4 text-accent-blue-light text-sm"
                >
                    {showMore
                        ? <div className="flex gap-2">
                        <button className="flex items-center gap-2">
                                بستن        
                            <CircleChevronUp size={16}/>
                        </button>
                    </div>
                        : <div className="flex gap-2">
                            <img src={doctorImage2} className="w-5 h-5 rounded-sm" />
                            <img src={doctorImage3} className="w-5 h-5 rounded-sm" />
                            <button className="flex items-center gap-2">
                            مشاهده پاسخ‌های بیشتر
                                <CircleChevronDown size={16}/>
                            </button>
                        </div>}
                </div>
            )}
        </div>
    );
};

QuestionsDocterItem.propTypes = {
    name: PropTypes.string.isRequired,
    allAnswers: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number,
            doctor: PropTypes.string,
            date: PropTypes.string,
            likes: PropTypes.number,
            text: PropTypes.string,
        })
    ).isRequired,
};

export default QuestionsDocterItem;
