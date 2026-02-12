import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={() => navigate("/upload")}>Upload Resume</button>
      <button onClick={() => navigate("/jd")}>Analyze Resume</button>
    </div>
  );
}
