import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctors } from '@/app/features/thunks/doctorsThunks';
import { useSearchParams } from 'react-router-dom';

export function useDoctorsData() {
  const dispatch = useDispatch();
  const { doctors, loading, error, size, searchValue } = useSelector(
    (state) => state.doctors
  );

  const [searchParams] = useSearchParams();

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();

    const rawParams = {
      services__slug: searchParams.get('services__slug'),
      skills__slug: searchParams.get('skills__slug'),
      addresses__state__codename: searchParams.get('addresses__state__codename'),
      addresses__district__codename: searchParams.get('addresses__district__codename'),
      addresses__neighborhoods__codename: searchParams.get('addresses__neighborhoods__codename'),
      gender_name: searchParams.get('gender_name'),
      search: searchParams.get('search') || searchValue,
      p: searchParams.get('p') || '1',
      size: searchParams.get('size') || size,
    };

    // فقط کلیدهایی که مقدار معتبر دارند اضافه می‌کنیم
    Object.entries(rawParams).forEach(([key, value]) => {
      if (value != null && value !== '') {
        params.set(key, value);
      }
    });

    return `/doctors/doctors?${params.toString()}`;
  }, [searchParams, size, searchValue]);

  useEffect(() => {
    dispatch(fetchDoctors(queryParams));
  }, [queryParams, dispatch]);

  return { doctors, loading, error };
}
