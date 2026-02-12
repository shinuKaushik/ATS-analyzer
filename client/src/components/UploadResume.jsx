import { useState } from "react";
import API from "../services/api";

export default function UploadResume() {
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append("resume", file);
    await API.post("/resume/upload", formData);
    alert("Resume uploaded");
  };

  return (
    <div>
      <h2>Upload Resume</h2>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={upload}>Upload</button>
    </div>
  );
}
