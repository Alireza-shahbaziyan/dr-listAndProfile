export const extractUnique = (array, field) => {
    const map = new Map();
  
    array.forEach(item => {
      item[field]?.forEach(sub => {
        if (!map.has(sub.slug)) {
          map.set(sub.slug, sub);
        }
      });
    });
  
    return Array.from(map.values());
  };