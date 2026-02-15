import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CompanyChecker from "./pages/CompanyChecker";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/company-checker" element={<CompanyChecker />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
