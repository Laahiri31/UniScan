import { BrowserRouter, Routes, Route } from "react-router-dom";
import Upload from "./pages/Upload";
import Fusion from "./pages/Fusion";
import Detection from "./pages/Detection";
import Report from "./pages/Report";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Upload />} />
        <Route path="/fusion" element={<Fusion />} />
        <Route path="/detection" element={<Detection />} />
        <Route path="/report" element={<Report />} />
  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
