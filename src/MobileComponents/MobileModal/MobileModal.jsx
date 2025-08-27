import PropTypes from "prop-types";
import EmblaCarousel from "./EmblaCarousel";
import clsx from "clsx";

const MobileModal = ({
  setselectItem,
  children,
  title,
  modalSize,
  selectItem,
  setmainModalSize,
  mainModalSize
}) => {
  const isExpanded = modalSize || mainModalSize ;

  return (
    <div className="w-full h-full">
      <div
        className={clsx(
          "bg-card-bg fixed bottom-0 overflow-hidden left-0 w-full flex flex-col rounded-t-[3rem] items-center z-50 transition-all duration-500 ease-in-out",
          isExpanded ? "h-[90%]" : "h-3/5 px-2 py-2"
        )}
      >
        <span
          className="w-14 h-[6px] top-2 absolute bg-primary rounded-full cursor-pointer"
          onClick={() => setmainModalSize(!mainModalSize)}
        ></span>

        {(!isExpanded || selectItem===1) &&(
          <div className="flex justify-between w-full pt-8 px-2">
            {title && <div className="text-lg font-bold text-center">{title}</div>}
            <EmblaCarousel
              setselectItem={setselectItem}
              selectItem={selectItem}
            />
          </div>
        )}

        <div className="overflow-y-auto w-full h-full hide-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

MobileModal.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  modalSize: PropTypes.bool,
  setmodalSize: PropTypes.func,
  setselectItem: PropTypes.func,
  selectItem: PropTypes.number,
  mainModalSize: PropTypes.bool,
  setmainModalSize: PropTypes.func
};

export default MobileModal;
