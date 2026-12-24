import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/footer.jsx";
import Header from "./components/header.jsx";
import ScrollManager from "./components/scroll-manager.jsx";
import HomePage from "./pages/home-page.jsx";
import Item from "./pages/Item";
import ListPage from "./pages/list-page";

function App() {
  return (
    <div className="app">
      <ScrollManager />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/items" element={<ListPage />} />
        <Route path="/items/:id" element={<Item />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
