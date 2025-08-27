
import PropTypes from 'prop-types'

const SubmitStepButton = ({setSelectItem}) => {
  return (
    <div onClick={()=>setSelectItem(4.6)}>
      btn
    </div>
  )
}

SubmitStepButton.propTypes = {
    setSelectItem:PropTypes.func.isRequired
}
export default SubmitStepButton
