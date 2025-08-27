import ReviewCard from "./ReviewCard"
import PropTypes from 'prop-types'
import ReviewHeader from "./ReviewHeader"
const Review = ({ userData, visibleReviews }) => {

    return (
        <div className="">
           <ReviewHeader visibleReviews={visibleReviews}/>
            <div className="space-y-4 md:m-0 m-4  lg:py-2 ">
                {Array.from({ length: visibleReviews }).map((_, i) => (
                    <ReviewCard key={i} user={userData} />
                ))}
            </div>
        </div>
    )
}
Review.propTypes = {
    userData: PropTypes.object.isRequired,
    visibleReviews: PropTypes.number.isRequired,
}
export default Review