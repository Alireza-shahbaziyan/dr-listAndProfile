import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux';
import { store } from '@/app/store';


createRoot(document.getElementById('root')).render(
    // add  <StrictMode> for prodaction
    <Provider store={store}>
      <App />
    </Provider>

)
