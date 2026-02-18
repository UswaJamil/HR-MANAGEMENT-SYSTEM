import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import EnterOTP from "./pages/EnterOTP";
import Dashboard from "./pages/Dashboard";
import SuccessModal from "./components/SuccessModal";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";

import ProfessionalInformation from "./pages/ProfessionalInformation";
import Documents from "./pages/Documents";
import AccountAccess from "./pages/AccountAccess";
import Details from "./pages/details";





function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/enter-otp" element={<EnterOTP />} />
      <Route path="/success" element={<SuccessModal />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/employees/add" element={<AddEmployee />} />
    

<Route path="/add-employee/professional" element={<ProfessionalInformation />} />

<Route path="/add-employee/documents" element={<Documents />} />

<Route path="/add-employee/account" element={<AccountAccess />} />
  <Route path="/details" element={<Details />} />






    </Routes>
  );
}

export default App;
