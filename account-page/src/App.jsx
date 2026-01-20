import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./page/Login";
import SignUp from "./page/SignUp";
import Forgotpass from "./components/ForgotPage";
import Dash from "./page/DashBoard";
import { Setting } from "./page/SettingPage";
import Account from "./page/PaymentAccount";
import { Project } from "./page/ProjectPage";

function App() {
  return (
    // <Routes>
    //   <Route path="/" element={<Navigate to="/login" />} />
    //   <Route path="/login" element={<Login />} />
    //   <Route path="/signup" element={<SignUp />} />
    //   <Route path="/forgotpassword" element={<Forgotpass/>}/>
    // </Routes>
    //<Project/>
    //<Setting/>
    //<Account/>
    <Dash/>
  );
}

export default App;
