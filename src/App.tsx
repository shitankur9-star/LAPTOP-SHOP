import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';
import { PageSkeleton } from '@/components/common/LoadingSpinner';

const AllProducts = lazy(() =>
  import('@/pages/AllProducts').then((module) => ({ default: module.AllProducts }))
);
const ProductDetail = lazy(() =>
  import('@/pages/ProductDetail').then((module) => ({ default: module.ProductDetail }))
);
const Compare = lazy(() =>
  import('@/pages/Compare').then((module) => ({ default: module.Compare }))
);
const Cart = lazy(() => import('@/pages/Cart').then((module) => ({ default: module.Cart })));
const Checkout = lazy(() =>
  import('@/pages/Checkout').then((module) => ({ default: module.Checkout }))
);
const About = lazy(() => import('@/pages/About').then((module) => ({ default: module.About })));
const Contact = lazy(() =>
  import('@/pages/Contact').then((module) => ({ default: module.Contact }))
);
const Wishlist = lazy(() =>
  import('@/pages/Wishlist').then((module) => ({ default: module.Wishlist }))
);
const FAQ = lazy(() => import('@/pages/FAQ').then((module) => ({ default: module.FAQ })));
const Blog = lazy(() => import('@/pages/Blog').then((module) => ({ default: module.Blog })));

function App() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<AllProducts />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="compare" element={<Compare />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="blog" element={<Blog />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
