import { Routes, Route } from "react-router-dom";

import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import Dashboard from "./components/Dashboard";
import UploadResume from "./components/UploadResume";
import JobDescriptionInput from "./components/JobDescriptionInput";
import ATSScore from "./components/ATSScore";
import ResumeEditor from "./components/ResumeEditor";

export default function RoutesConfig() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<UploadResume />} />
      <Route path="/jd" element={<JobDescriptionInput />} />
      <Route path="/score" element={<ATSScore />} />
      <Route path="/edit" element={<ResumeEditor />} />
    </Routes>
  );
}
