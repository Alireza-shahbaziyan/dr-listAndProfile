import LoadingSkeletonGrid from '@/DoctorListCmps/LoadingSkeletonGrid';
import ErrorMessage from '@/DoctorListCmps/ErrorMessage';
import NoDoctorsFound from '@/DoctorListCmps/NoDoctorsFound';
import LoadMoreButton from '@/DoctorListCmps/LoadMoreButton/LoadMoreButton';
import PropTypes from 'prop-types';

const StatusSection = ({
  loading,
  error,
  filtered,
  nextPage,
  loadMore,
}) => (
  <>
    {loading && <LoadingSkeletonGrid />}
    {error && <ErrorMessage message={error.message || error} />}
    {!loading && !filtered.length && <NoDoctorsFound />}
    {nextPage && !loading && <LoadMoreButton onClick={loadMore} />}
  </>
);

StatusSection.propTypes = {
  loading: PropTypes.bool.isRequired,
  error: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  filtered: PropTypes.array.isRequired,
  nextPage: PropTypes.string,
  loadMore: PropTypes.func.isRequired,
};
export default StatusSection;
