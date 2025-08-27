export const initialState = {
  doctors: [],
  skills: [],
  services: [],
  count: 0,
  loading: false,
  error: null,
  page: 1,
  previousPage:null,
  size: 5,
  searchValue:'',
  append:false,
  filters:null,
  meta:{
    h1: 'نوبت بهترین دکتر های ایران',
    meta_title: ' بهترین دکتر های ایران',
    meta_description: 'لیست بهترین پزشکان متخصص در ایران. بر پایه نظرات بیماران و تحلیل توسط هوش مصنوعی، انتخاب دقیق‌تری داشته باشید.',
  }
};