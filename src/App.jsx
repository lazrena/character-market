import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import ScrollManager from "./components/Scroll-manager.jsx";
import HomePage from "./pages/Home-page.jsx";
import Item from "./pages/Item";
import List from "./pages/List.jsx";
import NotFound from "./pages/Not-Found.jsx";

function App() {
  return (
    <div className="app">
      <ScrollManager />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/items" element={<List />} />
        <Route path="/items/:id" element={<Item />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
