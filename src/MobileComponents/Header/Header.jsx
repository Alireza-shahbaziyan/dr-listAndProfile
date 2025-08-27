import PropTypes from 'prop-types'
import { ArrowRight, AlertCircle, ThumbsUp, ThumbsDown  } from 'lucide-react';

import ArchiveMin from '@/assets/archive-minus.svg';
import message from '@/assets/message.svg';
import call from '@/assets/call-light.svg';
import generate from '../../assets/GenerateB.svg'
import InfoItem from './InfoItem';
import doctornameIcon from '@/assets/doctornameIcon.svg'
import clsx from 'clsx';
import Modal from '../../utils/Modal'
import { useState } from 'react';
import AIButtonContent from './AIButtonContent';
import { useSelector } from 'react-redux';

const Header = ({ modalSize, setmodalSize, mainModalSize }) => {
  
  const {image,full_name,skills} = useSelector(state => state.doctor.doctor)
  const isShrunk = modalSize || mainModalSize;
  const [isModalOpen, setIsModalOpen] = useState(false);
  console.log("immage",image);
  
  return (
    <header
      onClick={() => setmodalSize(false)}
      className="flex items-start justify-between px-6 text-text-primary bg-background rounded-xl shadow-sm p-4"
    >

      <div className="flex-shrink-0">
        <img src={ArchiveMin} alt="Archive" className="w-6 h-6" />
      </div>


      <div className="flex flex-col items-center gap-4 text-sm text-center">
        <img
          src={ image || 'https://www.shareicon.net/data/256x256/2016/08/18/813844_people_512x512.png'}
          alt="Doctor Profile"
          className={clsx(
            'rounded-full object-cover transition-all duration-500 delay-200',
            isShrunk ? 'w-14 h-14' : 'w-28 h-28'
          )}
        />

        <div className="flex flex-col items-center gap-1">
          <InfoItem icon={doctornameIcon} text={full_name} bold large />
          <InfoItem text={skills[0]?.title ?? 'تخصص تعیین نشده'} />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-6 pt-1">
          <div onClick={() => setIsModalOpen(true)} className="p-[1px] rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500">
            <div className="bg-card-bg rounded-xl p-2 text-white">
              <img src={generate} alt="generate" />
            </div>
          </div>

          <span  className="bg-card-bg p-2 rounded-2xl">
            <img src={call} alt="call" />
          </span>
          <span className="bg-card-bg p-2 rounded-2xl">
            <img src={message} alt="message" />
          </span>
        </div>
      </div>

      {/* Arrow */}
      <div className="cursor-pointer">
        <ArrowRight size={24} />
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        scroll={false}
      >
      <AIButtonContent/>
      </Modal>
    </header>
  );
};

Header.propTypes = {
  modalSize: PropTypes.bool,
  setmodalSize: PropTypes.func.isRequired,
  mainModalSize: PropTypes.bool,
};

export default Header;


