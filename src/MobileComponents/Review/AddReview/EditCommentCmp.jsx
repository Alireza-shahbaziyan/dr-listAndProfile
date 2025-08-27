import Points from './Points';
import AnonymusToggle from './AnonymusToggle';
import EditComtInput from "./EditComtInput";
import DoctorServices from "./DoctorServices";
import DurationSelector from "./DurationSelector";
import { useState } from "react";
import SecondStepEdit from './SecondStepEdit/SecondStepEdit';
import NextStepBtn from './NextStepBtn';

const EditCommentCmp = () => {
  const [step, setStep] = useState(1);

  return (
    <div dir='rtl' className="max-h-screen flex flex-col justify-between text-text-primary">
      {step === 1 ? (
        <>
          <Points />
          <AnonymusToggle />
          <EditComtInput type="text" placeholder="عنوان دیدگاه خود را بنویسید..." label="عنوان دیدگاه *" />
          <EditComtInput textarea={true} type="textarea" placeholder="دیدگاه خود را بنویسید..." label="متن دیدگاه * " />
          <div className="w-full md:h-14 md:overflow-scroll">
            <DoctorServices />
            <DurationSelector />
          </div>
          <NextStepBtn onClick={() => setStep(2)}/>
        </>
      ) : (
        <SecondStepEdit onBack={() => setStep(1)} />
      )}
    </div>
  );
};

export default EditCommentCmp;
