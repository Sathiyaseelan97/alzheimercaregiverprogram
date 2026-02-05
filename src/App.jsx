import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import PatientProfile from "./pages/PatientProfile";
import CarePlanner from "./pages/CarePlanner";
import SupportForum from "./pages/SupportForum";
import SafetyAlerts from "./pages/SafetyAlerts";
import AlzheimersGuide from "./pages/AlzheimersGuide";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patient-profile" element={<PatientProfile />} />
        <Route path="/care-planner" element={<CarePlanner />} />
        <Route path="/support-forum" element={<SupportForum />} />
        <Route path="/safety-alerts" element={<SafetyAlerts />} />
        <Route path="/alzheimers-guide" element={<AlzheimersGuide />} />
      </Routes>
    </>
  );
}

export default App;
