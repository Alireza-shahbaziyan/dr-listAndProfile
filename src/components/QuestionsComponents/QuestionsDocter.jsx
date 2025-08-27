import QuestionHeaderFilters from "./QuestionHeaderFilters";
import QuestionsDocterItem from "./QuestionsDocterItem";
import QuestionsTitle from "./QuestionsTitle";
import { useState } from "react";

const QuestionsDocter = () => {
    const [questions] = useState([
        {
            id: 0,
            questioner: "رضا احمدی",
            answer: [
                {
                    id: 1,
                    doctor: "دکتر محمدی",
                    date: "1404/02/27",
                    likes: 12,
                    text: "برای درمان مشکل شما توصیه می‌شود از رژیم غذایی خاصی پیروی کنید."
                },
                {
                    id: 2,
                    doctor: "دکتر رضایی",
                    date: "1404/02/28",
                    likes: 8,
                    text: "در صورت ادامه علائم، بهتر است آزمایش خون کامل انجام دهید."
                }
            ]
        },
        {
            id: 1,
            questioner: "سارا احمدی",
            answer: [
                {
                    id: 1,
                    doctor: "دکتر احمدی",
                    date: "1404/02/27",
                    likes: 20,
                    text: "این علائم می‌تواند مربوط به کم‌خونی باشد. مصرف آهن را افزایش دهید."
                },
                {
                    id: 2,
                    doctor: "دکتر کاظمی",
                    date: "1404/02/28",
                    likes: 14,
                    text: "حتماً با یک متخصص داخلی مشورت کنید و از خوددرمانی پرهیز کنید."
                }
            ]
        }
    ]);

    return (
        <div className="text-text-primary mt-4" dir="rtl">
            <QuestionsTitle />
            <QuestionHeaderFilters/>
            {questions.map((question) => (
                <QuestionsDocterItem
                    key={question.id}
                    name={question.questioner}
                    drName={question.answer[0].doctor}
                    doctorAnswer={question.answer[0].text}
                    Qdate={question.answer[0].date}
                    allAnswers={question.answer}  // پاس دادن همه جواب‌ها برای نمایش بیشتر
                />
            ))}
        </div>
    );
};

export default QuestionsDocter;
