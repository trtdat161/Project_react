import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./Home";
import { Details } from "./Details";
import { Display } from "./Display";
import { Seemore } from "./Seemore";
import "./App.css"; // chỉnh chung
function App() {
  return (
    <>
      {/* test */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Details/:name" element={<Details />} />
          <Route path="/Display/:dplays" element={<Display />} />
          <Route path="/Seemore" element={<Seemore />} />
        </Routes>
      </BrowserRouter>
      {/* test */}
    </>
  );
}

export default App;
