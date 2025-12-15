import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'; // ✅ Import
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from './redux/index'; 
import MainRoutes from './pages';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <MainRoutes />
        </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} /> {/* ✅ DevTools ishlatilsa */}
      </QueryClientProvider>
    </Provider>
  );
}

export default App;