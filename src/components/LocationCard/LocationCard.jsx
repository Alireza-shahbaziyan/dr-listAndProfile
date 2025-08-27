import "leaflet/dist/leaflet.css"
import LocationIcon from '../../assets/Location.svg'
import LeafletMap from "./LeafletMap";
import ShowPhoneNum from "./ShowPhoneNum";
import PropTypes from 'prop-types';



function LocationCard({ modalSize, setmodalSize ,addresses}) {
  return (
    !modalSize ? <div className="mb-4" dir="rtl">
      <div className="bg-card-bg rounded-3xl md:p-6 text-text-primary md:shadow-lg">
        <div className="flex flex-col lg:flex-row items-start gap-6 h-full">
          <div className="flex-1  space-y-3 md:space-y-2">
            <div className="flex items-center gap-2">
              <img src={LocationIcon} alt="ICON" className="p-2 md:p-0 bg-background-card rounded-full md:hidden w-8" />
              <h2 className="text-base font-bold md:text-xl text-text-primary">{addresses?.title}</h2>
            </div>
            <div className="inline-flex md:text-base text-sm items-center gap-1">
              <p className="text-text-primary font-semibold"></p>
              <p className="md:text-text-secondary">{addresses?.addresses} </p>
            </div>
            <ShowPhoneNum />
          </div>
          <LeafletMap location={addresses?.location} modalSize={modalSize} setmodalSize={setmodalSize} />
        </div>
      </div>
    </div> : <LeafletMap modalSize={modalSize} setmodalSize={setmodalSize} />
  )
}
LocationCard.propTypes = {
  modalSize: PropTypes.bool,
  setmodalSize: PropTypes.func,
  addresses: PropTypes.array
}
export default LocationCard;