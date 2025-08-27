export const handleClickCityInDropDown = (item, searchParams, setSearchParams) => {
    const existing = searchParams.getAll('addresses__state__codename');
    if (!existing.includes(item.value)) {
      searchParams.append('addresses__state__codename', item.value);
      setSearchParams(searchParams);
    }
  };
  
export  const handleClickServiceInDropDown = (item, searchParams, setSearchParams) => {
    const existing = searchParams.getAll('services__slug');
    if (!existing.includes(item.value)) {
      searchParams.append('services__slug', item.value);
      setSearchParams(searchParams);
    }
  };
  