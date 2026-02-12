export default function ATSScore() {
  const data = JSON.parse(localStorage.getItem("analysis"));

  return (
    <div>
      <h2>ATS Score: {data.atsScore}%</h2>

      <h3>Matched Skills</h3>
      <ul>{data.matchedSkills.map(s => <li key={s}>{s}</li>)}</ul>

      <h3>Missing Skills</h3>
      <ul>{data.missingSkills.map(s => <li key={s}>{s}</li>)}</ul>

      <h3>Suggestions</h3>
      <ul>{data.suggestions.map(s => <li key={s}>{s}</li>)}</ul>
    </div>
  );
}
