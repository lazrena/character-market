import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/header";
import Footer from "./components/footer";
import DetailPage from "./pages/detail-page";
import HomePage from "./pages/home-page";
import Listpage from "./pages/list-page";
import ScrollManager from "./components/scroll-manager.jsx";

function App() {
  return (
    <>
      <Header />
      <ScrollManager />

      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/items" element={<Listpage />}></Route>
        {/* item/:id 부분에 1,2,3 같은 캐릭터 번호 들어갑니다. */}
        <Route path="/items/:id" element={<DetailPage />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
