import { ArrowRight2, SearchNormal } from "iconsax-reactjs"
import { ArrowRight, Search } from "lucide-react"


const MobileNavigationButton = () => {
  return (
    <div className="md:hidden px-4 py-2 mt-4 flex justify-between items-center">
            <div><ArrowRight/></div>
            <div><SearchNormal/></div>
    </div>
  )
}

export default MobileNavigationButton
