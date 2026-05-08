import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import PageLayout from './layouts/PageLayout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProductList from './pages/Products/ProductList';
import ProductDetail from './pages/Products/ProductDetail';
import Cart from './pages/Products/Cart';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Outlet />}>
            <Route index element={<ProductList />} />
            <Route path="cart" element={<Cart />} />
            <Route path=":id" element={<ProductDetail />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
