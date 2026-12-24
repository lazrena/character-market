import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Item from "./pages/item";
import List from "./pages/list";

function App() {
  return (
    <>
      <nav>
        <Link to="/">메인</Link>
        <Link to="/items">목록</Link>
        <Link to="/item/2">상세</Link>
      </nav>

      <Routes>
        <Route path="/" element={""}></Route>
        <Route path="/items" element={<List />}></Route>
        <Route path="/item/:id" element={<Item />}></Route>
      </Routes>
    </>
  );
}

export default App;
