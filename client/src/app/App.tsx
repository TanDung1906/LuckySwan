import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "../features/home/Home";
import { Login } from "../features/auth/pages/Login";
import { Signup } from "../features/auth/pages/Signup";
import { VerifyEmail } from "../features/auth/pages/VerifyEmail";
import { AppLayout } from "./AppLayout";
import { NotReady } from "./NotReady";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify" element={<VerifyEmail />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotReady />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
