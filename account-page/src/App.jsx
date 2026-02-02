import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./page/Login";
import SignUp from "./page/SignUp";
import Forgotpass from "./components/ForgotPage";
import Dash from "./page/DashBoard";
import { Setting } from "./page/SettingPage";
import Account from "./page/PaymentAccount";
import { Project } from "./page/ProjectPage";
import { Pricing } from "./page/PricingPage";
import { About } from "./page/wizardPage/About";
import { WizardNav } from "./page/wizardPage/WizardNav";
import SecuritySet from "./page/SecuritySetting";
import { NewProd } from "./page/newProductPage/NewProduct";
import { ProfileProjects } from "./page/profilePage/ProfileProject";
import { ProfileTeam } from "./page/ProfilePage/ProfileTeam";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./utils/Theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
    {/* <Routes>
    <Route path="/" element={<Navigate to="/login" />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<SignUp />} />
    <Route path="/forgotpassword" element={<Forgotpass/>}/>
    </Routes>
    <Project/>
    <Setting/>
    <Account/>
    <Dash/>
    <Pricing/>
    <WizardNav />
    <SecuritySet/>
    <NewProd/><ProfileTeam/> */}
     <>
      <CssBaseline />
      <ProfileProjects/>
    </>
    </ThemeProvider>
  );
}

export default App;
