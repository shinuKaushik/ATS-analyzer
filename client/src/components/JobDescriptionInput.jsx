import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function JobDescriptionInput() {
  const [jd, setJd] = useState("");
  const navigate = useNavigate();

  const analyze = async () => {
    const res = await API.post("/resume/analyze", { jobDescription: jd });
    localStorage.setItem("analysis", JSON.stringify(res.data));
    navigate("/score");
  };

  return (
    <div>
      <h2>Job Description</h2>
      <textarea rows="8" onChange={(e) => setJd(e.target.value)} />
      <button onClick={analyze}>Analyze</button>
    </div>
  );
}
