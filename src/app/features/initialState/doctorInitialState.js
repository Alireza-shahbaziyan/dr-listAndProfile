const initialState = {
  doctor: {
    slug: "",
    full_name: "",
    score: 0,
    medical_code: "",
    about: "",
    gender_name: "",
    addresses: [
      {
        title: "",
        address: "",
        state: null,
        district: null,
        location: { lat: 0, lon: 0 }

      },
    ],
    skills: [
      {
        slug: "",
        title: "",
      },
    ],
    image: "",
    services: [
      {
        slug: "",
        title: "",
        is_active: false,
      },
    ],
    tags: [],
    meta: {
      h1: "",
      meta_title_seo: "",
      meta_description_seo: "",
    },
  },
  loading: false,
  error: null,
  modalSize: false,
};


export default initialState;