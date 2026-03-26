import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ThaiBox from "./pages/ThaiBox";
import BJJ from "./pages/BJJ";
import Products from "./pages/Products";
import MMA from "./pages/MMA";
import Coach from "./pages/Coach";
import OnlineTrainings from "./pages/OnlineTrainings";
import OnlineTrainingDetail from "./pages/OnlineTrainingDetail";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="thaibox" element={<ThaiBox />} />
          <Route path="bjj" element={<BJJ />} />
          <Route path="mma" element={<MMA />} />
          <Route path="video-lekce" element={<OnlineTrainings />} />
          <Route path="video-lekce/:id" element={<OnlineTrainingDetail />} />
          <Route path="produkty" element={<Products />} />
          <Route path="trener" element={<Coach />} />
          <Route path="kontakt" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}