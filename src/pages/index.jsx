import { useRoutes } from 'react-router-dom';
import Layout from '../layout/Layout';
import Home from './Home';
import Products from './Products';
import DetailPage from './DetailPage';
import Wishlist from './Wishlist';
import NotFound from './NotFound';

const MainRoutes = () => {
  return useRoutes([
    {
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/products', element: <Products /> },
        { path: '/products/:id', element: <DetailPage /> },
        { path: '/wishlist', element: <Wishlist /> },
        { path: '*', element: <NotFound /> }
      ]
    }
  ]);
};

export default MainRoutes;