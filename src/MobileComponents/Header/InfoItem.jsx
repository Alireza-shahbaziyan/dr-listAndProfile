
import clsx from 'clsx';
import PropTypes from 'prop-types'

const InfoItem = ({ icon, text,bold,large }) => (
    <div className='flex gap-2'>
      {icon &&<img src={icon}/>}
      <p className={clsx({
        'font-bold':bold,
        'text-lg':large
      })}>{text}</p>
    </div>
  );
  
  
InfoItem.propTypes = {
    icon:PropTypes.node,
    text:PropTypes.string.isRequired,
    bold:PropTypes.bool,
    large:PropTypes.bool,
    
}

export default InfoItem