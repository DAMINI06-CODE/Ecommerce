import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import SubCategoryPage from "./pages/SubCategoryPage";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import SearchPage from "./pages/Search";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import ToastContainer from "./components/ToastContainer";
import Checkout from "./pages/Checkout";

export default function App(){
  return (
    <Router>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/category/:main" element={<CategoryPage/>} />
        <Route path="/category/:main/:sub" element={<SubCategoryPage/>} />
        <Route path="/product/:id" element={<ProductDetails/>} />
        <Route path="/product/local" element={<ProductDetails/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/orders" element={<Orders/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/search" element={<SearchPage/>} />
      </Routes>
    </Router>
  );
}
