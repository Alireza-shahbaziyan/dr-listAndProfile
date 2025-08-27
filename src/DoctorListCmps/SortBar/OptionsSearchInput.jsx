import { Map1 } from "iconsax-reactjs";
import { Search } from "lucide-react";
import PropTypes from 'prop-types';
import { useState, useMemo } from "react";
import { debounce } from "@/utils/debounce";
import { useFilterParams } from '@/hooks/useFilterParams';

const OptionsSearchInput = ({ showMap, onMapToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const { setFilterParam } = useFilterParams();

  // Create a debounced handler for search logging
  const debouncedLogSearch = useMemo(
    () =>
      debounce((value) => {
        console.log(value);
        setFilterParam('search',value)
      }, 700), 
    []
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedLogSearch(value); // This will log with delay
  };
    
  return (
    <div className='flex items-center gap-4'>
      <form
        onSubmit={(e) => e.preventDefault()}
        className='items-center gap-2 bg-primary h-12 relative px-8 rounded-2xl border border-background-card text-text-primary hidden md:flex lg:w-80 md:w-72 w-48'>
        <Search size={16} className='absolute right-4 text-text-secondary' />
        <input
          value={searchValue}
          onChange={handleChange}
          className='h-full w-full bg-primary focus-visible:outline-none mr-2'
          type="text"
          placeholder="جستجوی "
        />
      </form>
      <button onClick={onMapToggle} className=' h-12 lg:w-48 rounded-2xl text-accent-blue-dark 
       md:flex  items-center justify-center gap-2 border border-accent-blue-dark'>
        <Map1 size={24} />
        <span>{showMap ? 'بستن نقشه' : 'نمایش روی نقشه'}</span>
      </button>
    </div>
  )
}

OptionsSearchInput.propTypes = {
  showMap: PropTypes.bool,
  onMapToggle: PropTypes.func
}

export default OptionsSearchInput
