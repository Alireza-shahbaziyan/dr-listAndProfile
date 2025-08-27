
import { CloseCircle } from 'iconsax-reactjs'
import PropTypes from 'prop-types'

const ResetFilters = ({handleResetFilters,filtersAreActive}) => {
    return (
        <>
            {filtersAreActive && <button
                onClick={handleResetFilters}
                className="text-sm w-full h-full rounded-2xl flex justify-around gap-2 items-center py-2 px-4 text-text-red cursor-pointer transition-all duration-200 ease-in-out hover:text-text-primary "
            >
                <span>حذف فیلتر</span>
                <CloseCircle  />
            </button>}
        </>
    )
}

ResetFilters.propTypes = {
    handleResetFilters:PropTypes.func.isRequired,
    filtersAreActive:PropTypes.bool.isRequired
}

export default ResetFilters
