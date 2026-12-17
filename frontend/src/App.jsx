import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* Layout */
import MainLayout from "./pages/Layout/MainLayout";
// import AdminLayout from "./pages/Layout/AdminLayout";

/* Main Pages */
import Home from "./pages/MainPage/Home";
import Features from "./pages/MainPage/Features";
import About from "./pages/MainPage/About";
import NotFound from "./pages/MainPage/NotFound";
import UserSignIn from "./pages/MainPage/User";
import Products from "./pages/MainPage/Products";
import ProductDetail from "./pages/MainPage/ProductDetail";
import Cart from "./pages/MainPage/Cart";
import Checkout from "./pages/MainPage/Checkout";

/* Dashboard */
// import Dashboard from "./pages/Dashboard/Dashboard";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/user/signin" element={<UserSignIn />} />
        </Route>
        
        {/* Dashboard - Uncomment if needed */}
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}

export default App;