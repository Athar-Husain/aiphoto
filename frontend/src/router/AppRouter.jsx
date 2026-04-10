import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Camera from "../pages/Camera";
import Preview from "../pages/Preview";
import Processing from "../pages/Processing";
import Result from "../pages/Result";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/processing" element={<Processing />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}
