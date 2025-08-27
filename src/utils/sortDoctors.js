export const sortDoctorsByScore = (doctors = [], direction = 'desc') => {
    // safe number conversion, missing score => 0
    const toNum = (d) => Number(d?.score ?? 0);
  
    const sorted = [...doctors].sort((a, b) => toNum(b) - toNum(a)); // default: desc
    return direction === 'asc' ? sorted.reverse() : sorted;
  };
  