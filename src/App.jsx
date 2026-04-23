import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Search from "./pages/Search";
import MyPurchase from "./pages/MyPurchase";
import MyAccount from "./pages/MyAccount";
import EditProfile from "./pages/EditProfile"; 
import PinVerification from "./pages/PinVerification";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import EditAddress from "./pages/EditAddress";
import Payment from "./pages/Payment";     

import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminCustomers from "./pages/admin/AdminCustomers";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/search" element={<Search />} />
      <Route path="/mypurchase" element={<MyPurchase />} /> 
      <Route path="/myaccount" element={<MyAccount />} /> 
      <Route path="/profile/edit/:field" element={<EditProfile />} />
      <Route path="/profile/pin/:action" element={<PinVerification />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/edit-address" element={<EditAddress />} />
      <Route path="/payment" element={<Payment />} /> 
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} /> {/* Path: /admin */}
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} /> 
        <Route path="customers" element={<AdminCustomers />} />
      </Route>
    </Routes>
  );
}

export default App;