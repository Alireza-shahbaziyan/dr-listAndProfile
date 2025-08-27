// Function to format states data for use in a dropdown or similar component
export const formatStates = (rawstates = []) => (
    rawstates.map((city) => ({
        label: city.title,
        value: city.codename,
        drCount: city.dr_count,
    }))
);
export const formatServices = (rawServices = []) => {
    const list = Array.isArray(rawServices) ? rawServices : rawServices.results ?? [];
    return list.map((service) => ({
      label: service.title,
      value: service.slug,
      is_active: service.is_active,
    }));
  };

// Function to format city data for use in a dropdown or similar component
export const formatCitys = (rawstates = []) => (
    rawstates.map((city) => ({
        label: city.title,
        value: city.codename,
        drCount: city.dr_count,
    }))
);

// Function to format skills data for use in a dropdown or similar component

export const formatskills = (rawskills = []) => (
    rawskills.map((specialty) => ({
        label: specialty.title,
        value: specialty.slug,
        is_active: specialty.is_active,
    }))
);