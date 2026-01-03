import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import HomePages from "./pages/HomePage";
import LayananPage from "./pages/LayananPage";
import PortfolioPage from "./pages/PortfolioPage";
import FaqPage from "./pages/FaqPage";
import KontakPage from "./pages/KontakPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePages />} />
          <Route path="/layanan" element={<LayananPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/kontak" element={<KontakPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
