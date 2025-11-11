import "./App.css";
import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import NotFound from "./pages/NoteFoundPage";
import PrivateRoutes from "./utils/PrivateRoutes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PrivateRoutes element={<HomePage />} />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Signin" element={<Signin />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
