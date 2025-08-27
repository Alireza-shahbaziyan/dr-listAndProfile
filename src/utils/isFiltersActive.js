// src/utils/isFiltersActive.js
/**
 * Checks whether any filters are active based on search parameters.
 * Ignores `search` parameter completely.
 *
 * @param {URLSearchParams} searchParams
 * @returns {boolean}
 */
export function isFiltersActive(searchParams) {
  if (!searchParams.toString()) return false;

  // Remove `search` parameter from consideration
  const paramsWithoutSearch = Array.from(searchParams.entries()).filter(
    ([key]) => key !== 'search'
  );

  // If after removing search param there are no other filters, return false
  return paramsWithoutSearch.length > 0;
}
