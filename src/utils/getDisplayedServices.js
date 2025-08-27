/**
 * Filters and returns limited number of services
 * @param {Array} services - List of service objects
 * @param {Object} options
 * @param {boolean} options.justActive - If true, only return active services
 * @param {number} options.max - Maximum number of services to return
 * @returns {Array} Filtered and sliced services
 */
const getDisplayedServices = (
    services = [],
    { justActive = false, max = 3 } = {}
  ) => {
    return services
      .filter(service => service && (!justActive || service.is_active))
      .slice(0, max)
      .map(service => ({
        title: service.title || '',
        slug: service.slug || '',
        is_active: Boolean(service.is_active),
      }));
  };
  
  export default getDisplayedServices;