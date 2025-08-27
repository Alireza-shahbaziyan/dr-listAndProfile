import {
  fetchCitys,fetchNeighborhoods
} from '@/app/features/thunks/filtersThunks';

export const createHandleSelect = (setFilterParam, dispatch) => {
  
  const setParam = (key) => (item) => setFilterParam(key, item.value);

  return {
    states: (item) => {
      setParam('addresses__state__codename')(item);
      dispatch(fetchCitys(`doctors/states/${item.value}/districts/`));
    },
    services: setParam('services__slug'),
    skills: setParam('skills__slug'),
    citys:(item)=>{
      setParam('addresses__district__codename')(item);
      dispatch(fetchNeighborhoods(`doctors/districts/${item.value}/neighborhoods/`))
    },
    neighborhoods:setParam('addresses__neighborhoods__codename'),
    gender: setParam('gender_name'),
    notReady: () =>
      alert('Sorry, this filter is not yet complete. Please try again later.'),
  };
};
