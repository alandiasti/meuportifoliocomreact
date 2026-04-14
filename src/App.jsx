import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Areas from "./components/Areas";
import Footer from "./components/Footer";
import Sobre from "./pages/Sobre";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <Areas />
          </>
        } />

        <Route path="/sobre" element={<Sobre />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;