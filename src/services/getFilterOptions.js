import api from '@/lib/axios';

const getFilterOptions = (url) => api.get(url);


export default getFilterOptions;
