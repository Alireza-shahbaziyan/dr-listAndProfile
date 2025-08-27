
import PropTypes from 'prop-types'
import { ChevronDown } from 'lucide-react';

const SelectedTag = ({set,show,services,setSelected,selected,showServices,width="w-full",showNumber=false}) => {
  return (
    <div className="relative">
              <button
                className={`${width} bg-accent-purple flex items-center justify-between px-4 py-2 rounded-2xl hover:bg-background-hover transition-colors text-text-gray`}
                onClick={() => set(!show)}
              >
                {selected ===""?<span>خدمات خود را انتخاب کنید</span>:<div className="text-white flex items-center gap-2">
                    {<p>{selected}</p>}
                    {showNumber&&<p>(15)</p>}
                     </div>}
                <ChevronDown size={18} className={`transition-transform ${showServices ? "rotate-180" : ""}`} />
              </button>
              {show && (
                <div className="bg-accent-purple absolute left-0 right-0 top-10 mt-2 py-2 rounded-xl shadow-lg z-10">
                  {services.map((service) => (
                    <button
                      key={service}
                      className={`w-full px-4 py-2 text-right hover:bg-background-hover transition-colors ${selected  === service ? "text-accent-blue" : "text-text-primary"
                        }`}
                      onClick={() => {
                        setSelected(service);
                        set(false);
                      }}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              )}
            </div>
  )
}

SelectedTag.propTypes = {
    set:PropTypes.func.isRequired,
    show:PropTypes.bool.isRequired,
    services:PropTypes.array.isRequired,
    setSelected:PropTypes.func.isRequired,
    selected:PropTypes.string.isRequired,
    showServices:PropTypes.bool.isRequired,
    width:PropTypes.string,
    showNumber:PropTypes.number
    

}

export default SelectedTag