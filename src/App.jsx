import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Search from "./pages/Search";
import MyPurchase from "./pages/MyPurchase";
import MyAccount from "./pages/MyAccount";
import EditProfile from "./pages/EditProfile"; 
import PinVerification from "./pages/PinVerification";
import ProductDetail from "./pages/ProductDetail";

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
    </Routes>
  );
}

export default App;