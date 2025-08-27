import PropTypes from 'prop-types';

const ErrorMessage = ({ message }) => (
  <h6 className="text-red-600 font-bold md:text-2xl my-4">
    خطا در بارگذاری اطلاعات: {message}
  </h6>
);

ErrorMessage.propTypes = {
  message: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
  ]).isRequired,
};

export default ErrorMessage;
