
import Home from "./pages/Home";
import CoinDetails from "./pages/CoinDetails";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/coin/:id" element={<CoinDetails/>} />
      </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
