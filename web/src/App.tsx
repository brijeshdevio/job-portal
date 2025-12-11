import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer, Navbar } from "@/components";
import { Home } from "@/pages";
import "@/App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}
