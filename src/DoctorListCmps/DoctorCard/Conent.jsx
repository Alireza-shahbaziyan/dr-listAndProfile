import { CallCalling, Hospital, MessageText } from "iconsax-reactjs"


const Conent = () => {
  return (
    <div className="md:absolute md:left-10 md:bottom-10 gap-4 w-full md:w-auto  flex justify-center items-center py-2">
        <MessageText  className="text-white md:w-6 md:h-6 w-4 h-4" />
        <CallCalling  className="text-white  md:w-6 md:h-6 w-4 h-4" />
        <Hospital className="text-white  md:w-6 md:h-6 w-4 h-4" />
    </div>
  )
}

export default Conent
