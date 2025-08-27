export const getDoctorTitle = (filters, skills, services) => {
  const { specialty, service, city, district, gender, online, featured } = filters;

  const parts = [];

  // Gender
  if (gender === 'مرد') parts.push('دکترهای مرد');
  else if (gender === 'زن') parts.push('دکترهای زن');
  else parts.push('دکترهای');

  // Specialty
  if (specialty) {
    const spec = skills.find((s) => s.slug === specialty);
    if (spec) parts.push(`تخصص ${spec.title}`);
  }

  // Service
  if (service) {
    const serv = services.find((s) => s.slug === service);
    if (serv) parts.push(`خدمت ${serv.title}`);
  }

  // Location
  if (city) parts.push(`در ${city}`);
  if (district) parts.push(`منطقه ${district}`);

  // Status
  if (featured) parts.push('ویژه');

  if (online === 'true') parts.push('دارای نوبت آنلاین');
  else if (online === 'false') parts.push('نوبت حضوری');

  return `نوبت بهترین ${parts.join(' ')} ایران`;
};
