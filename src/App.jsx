import DataMapping from "./compoents/Logic";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DataMapping />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
