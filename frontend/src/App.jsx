import { BrowserRouter, Routes  , Route} from 'react-router-dom'
import './App.css'

import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Shop from './components/shop/Shop'
import CartDetails from './pages/CartDetails'
import Register from './pages/Register'
import Login from './pages/Login'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { getUserProfile } from './components/auth/authSlice'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import MyOrders from './pages/MyOrders'
import OrderDetails from './pages/OrderDetails'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './components/admin/AdminDashboard'
import AdminProtectedRoute from './components/admin/AdminProtectedRoutes'
import AdminProducts from './components/admin/AdminProducts'

function App() {

  const dispatch = useDispatch();

  useEffect (() => {
    dispatch(getUserProfile());
  } , [dispatch])
 
  return (
    <>
     <BrowserRouter>
    <Routes>

  {/* Customer Website Routes */}

  <Route path="/" element={<MainLayout />}>

    <Route index element={<Home />} />

    <Route path="products" element={<Shop />} />

    <Route path="products/:id" element={<ProductDetails />} />

    <Route path="cart" element={<CartDetails />} />

    <Route path="register" element={<Register />} />

    <Route path="login" element={<Login />} />

    <Route path="checkout" element={<Checkout />} />

    <Route path="order-success" element={<OrderSuccess />} />

    <Route path="my-orders" element={<MyOrders />} />

    <Route path="order-details/:orderId" element={<OrderDetails />} />

  </Route>


  {/* Admin Panel Routes */}

  <Route element={<AdminProtectedRoute />}>

    <Route path="/admin" element={<AdminLayout />}>

      <Route index element={<AdminDashboard />} />

      <Route path='products' element = {<AdminProducts />}/>

    </Route>

  </Route>

</Routes>
 </BrowserRouter>
    </>
  )
}

export default App
