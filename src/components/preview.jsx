import "../styles/preview.css";

export function Preview({ generalSaved, SavedEdu, savedProf }) {
  return (
    <div className="preview">
      {/* <h2>About</h2> */}
      <div className="previewGen">
        <h1>{generalSaved.fname}</h1>
        <p>{generalSaved.email}</p>
        <p>{generalSaved.phone}</p>
        <p>{generalSaved.place}</p>
      </div>

      <h2>Educational Experience</h2>
      {SavedEdu.map((edu) => (
        <div key={edu.id} className="previewEdu" data-id={edu.id}>
          <p>{edu.degree}</p>
          <p>{edu.school}</p>
          <p>
            {edu.city}, {edu.country}
          </p>
          <p>
            {edu.startDate} – {edu.endDate}
          </p>
        </div>
      ))}
      <h2>Professional Experience</h2>
      {savedProf.map((prof) => (
        <div key={prof.id} className="previewEdu" data-id={prof.id}>
          <p>{prof.jobTitle}</p>
          <p>{prof.company}</p>
          <p>
            {prof.startDate} – {prof.endDate}
          </p>
          <p>{prof.description}</p>
        </div>
      ))}
    </div>
  );
}
