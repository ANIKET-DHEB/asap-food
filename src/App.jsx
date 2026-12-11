
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import WeeklyMenu from "./components/WeeklyMenu";
import About from "./components/About";
import Contact from "./components/Contact";
import PopularFood from "./components/PopularFood";
import Footer from "./components/Footer";
import MyOrders from "./components/MyOrders";
import Login from "./components/Login";
function Home() {
  return (
    <>
      <Hero />
      <WeeklyMenu />
      <PopularFood />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
