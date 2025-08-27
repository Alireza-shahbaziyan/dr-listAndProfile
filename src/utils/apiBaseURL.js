// 
const baseURL = import.meta.env.VITE_API_BASE_URL;
if (!baseURL) {
  throw new Error('[Config Error] VITE_API_BASE_URL is missing in environment variables.');
}

export default baseURL;
