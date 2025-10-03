import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './index.jsx'


import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import './index.css'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';

export const theme = createTheme({ 
  palette: {
    mode: 'light',
    primary: {
      main: '#1b3764',
    }
  },
});

import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
   <ReactDOM.StrictMode>
      <ThemeProvider theme={theme}>
          <BrowserRouter>
            <CssBaseline />
            <App />
          </BrowserRouter>
      </ThemeProvider>
    </ReactDOM.StrictMode>
)
