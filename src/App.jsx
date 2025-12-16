import DataMapping from "./compoents/Logic";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DataMapping />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </>
  );
}

export default App;
