// React
import { useEffect, useMemo, useState } from 'react';
import { debounce } from '@/utils/debounce';

// Redux
import { useDispatch, useSelector } from 'react-redux';
import { fetchCitys, fetchServices, fetchStates, fetchskills, fetchForSearchDropsItems, fetchNeighborhoods } from '@/app/features/thunks/filtersThunks';
import { isFiltersActive } from '@/utils/isFiltersActive';


// Hooks
import { useFilterParams } from '@/hooks/useFilterParams';
import { createHandleSelect } from '@/hooks/handleSelectFilterDropdown';

// Components
import MobileSortButton from './FilterOptionsCmps/MobileSortButton';
import ResetFilters from './FilterOptionsCmps/ResetFilters';
import Dropdown from './DropdownCmps/Dropdown';

const DROPDOWN_CONFIG_TEMPLATE = [
  { title: 'تخصص', key: 'skills', search: true },
  { title: 'خدمات', key: 'services', search: true },
  { title: 'استان', key: 'states', search: true },
  { title: 'شهر', key: 'citys' },
  { title: 'محدوده', key: 'neighborhoods' },
  { title: 'نشان' },
  { title: 'جنسیت', key: 'gender' },
  { title: 'نوبت دهی', key: 'appointmentTypes' },
];

const FiltersGrid = () => {
  const dispatch = useDispatch();
  const { searchParams, setFilterParam, clearFilterParams } = useFilterParams();
  const filters = useSelector((state) => state.filters.filters);

  const [openDropdown, setOpenDropdown] = useState(null);
  const toggleDropdown = (title) =>
    setOpenDropdown((prev) => (prev === title ? null : title));

  const searchDropdown = useMemo(
    () =>
      debounce((value, urlSlug) => {
        dispatch(fetchForSearchDropsItems({ urlSlug, value }));
      }, 500),
    [dispatch]
  );

  const options = useMemo(
    () => ({
      services: filters.services ?? [],
      skills: filters.skills ?? [],
      appointmentTypes: filters.appointmentTypes ?? [],
      states: filters.states ?? [],
      gender: filters.gender ?? [],
      citys: filters.citys ?? [],
      neighborhoods: filters.neighborhoods ?? []
    }),
    [filters]
  );

  useEffect(() => {
    [fetchStates('/doctors/states'), fetchServices(), fetchCitys(), fetchskills(), fetchNeighborhoods()].forEach(dispatch);
  }, [dispatch]);

  const handleSelect = useMemo(
    () => createHandleSelect(setFilterParam, dispatch),
    [setFilterParam, dispatch]
  );

  const dropdowns = DROPDOWN_CONFIG_TEMPLATE.map((cfg) => ({
    ...cfg,
    onSelect: handleSelect[cfg.key] ?? handleSelect.notReady,
    searchHandler: cfg.search ? searchDropdown : undefined,
  }));

  return (
    <div className="overflow-x-auto z-50 md:overflow-visible hide-scrollbar w-full md:flex justify-center md:py-4 md:border-b md:border-b-border md:mb-4">
      <div className="flex flex-row items-center gap-2 py-2 w-max md:w-auto">
        <MobileSortButton />
        {dropdowns.map(({ title, key, onSelect, search, searchHandler }) => (
          <Dropdown
            key={title}
            title={title}
            itemsList={key ? options[key] : []}
            slug={key}
            onSelect={onSelect}
            showSearchInput={search}
            searchHandler={searchHandler}
            isOpen={openDropdown === title}
            onToggle={() => toggleDropdown(title)} />
        ))}
        <ResetFilters
          filtersAreActive={isFiltersActive(searchParams)}
          handleResetFilters={clearFilterParams} />
      </div>
    </div>
  );
};

export default FiltersGrid;
