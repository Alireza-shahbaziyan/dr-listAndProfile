import PropTypes from 'prop-types'
const EditComtInput = ({label,type,placeholder,textarea=false}) => {
  return (
      <div className='bg- py-4 md:py-2 px-4'>
        <label>{label}</label>
        {
          textarea ?
          <textarea type={type} className='rounded-2xl h-24 w-full px-4 py-2 my-2 md:my-0 bg-background-card' placeholder={placeholder}/>:
        <input type={type} className='rounded-2xl w-full px-4 py-2 my-2 bg-background-card' placeholder={placeholder}/>
        }
    </div>
  )
}
EditComtInput.propTypes = {
  label: PropTypes.string,
  type:PropTypes.string,
  placeholder:PropTypes.string,
  textarea:PropTypes.bool,
};
export default EditComtInput