import App from './App';
import './styles/index.css';
import store from './store/index';
import { Provider } from 'react-redux';
import { createRoot } from 'react-dom/client';
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import ErrorBoundary from './components/ErrorBoundary';
import ThemeInitializer from './hooks/theme-initializer';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <Provider store={store}>
      <ThemeInitializer>
        <BrowserRouter>
          <ToastContainer
            theme="dark"
            autoClose={2000}
            position="bottom-right"
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
          <App />
        </BrowserRouter>
      </ThemeInitializer>
    </Provider>
  </ErrorBoundary>,
)


