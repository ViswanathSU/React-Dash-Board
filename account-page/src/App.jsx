import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./page/Login";
import SignUp from "./page/SignUp";
import Forgotpass from "./components/ForgotPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgotpassword" element={<Forgotpass/>}/>
    </Routes>
  );
}

export default App;
