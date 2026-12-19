import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import { PageShell } from "./components/layout/PageShell";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { DownloadPage } from "./pages/DownloadPage";
import { FAQPage } from "./pages/FAQPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPage } from "./pages/PrivacyPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PageShell />}>
          <Route index element={<HomePage />} />
          <Route path="system" element={<ProductPage kind="system" />} />
          <Route path="driver" element={<ProductPage kind="driver" />} />
          <Route path="admin" element={<ProductPage kind="fleet" />} />
          <Route path="scoring" element={<ProductPage kind="scoring" />} />
          <Route path="partner" element={<ProductPage kind="partner" />} />
          <Route path="download" element={<DownloadPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="ui-ux" element={<Navigate to="/driver" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
