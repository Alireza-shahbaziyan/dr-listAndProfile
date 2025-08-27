import PropTypes from 'prop-types';
import SkeletonCard from '@/DoctorListCmps/SkeletonCard/SkeletonCard';

const LoadingSkeletonGrid = ({ count = 6 }) => (
  <div className="w-full justify-center items-center flex flex-wrap flex-col gap-4 ">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

LoadingSkeletonGrid.propTypes = {
  count: PropTypes.number,
};

export default LoadingSkeletonGrid;
