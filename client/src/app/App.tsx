import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "../features/home/Home";
import { Login } from "../features/auth/pages/Login";
import { Signup } from "../features/auth/pages/Signup";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}
