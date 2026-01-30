import { useState } from "react";

export function Education({ onSaveEdu, savedEdu, onDeleteEducation }) {
  const [draft, setDraft] = useState({
    degree: "",
    school: "",
    city: "",
    country: "",
    startDate: "",
    endDate: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  }
  function handleSave() {
    onSaveEdu(draft);
    // console.log("saved", generalSaved);
    setDraft({
      degree: "",
      school: "",
      city: "",
      country: "",
      startDate: "",
      endDate: "",
    });
  }

  function handleEdit(edu) {
    setDraft({
      id: edu.id,
      degree: edu.degree,
      school: edu.school,
      city: edu.city,
      country: edu.country,
      startDate: edu.startDate,
      endDate: edu.endDate,
    });
    // savedEdu(edu); //brauche ich das?
    // console.log("id:" + id);
  }

  function handleDelete(id) {
    onDeleteEducation(id);
    // console.log("id:" + id);
  }

  return (
    <div className="generalInformation education">
      <h1>Educational Experience</h1>
      <div className="addNew inputFields">
        <label htmlFor="degree">Degree:</label>
        <input
          type="text"
          id="degree"
          name="degree"
          value={draft.degree}
          onChange={handleChange}
        ></input>
        <label htmlFor="school">School:</label>
        <input
          type="text"
          id="school"
          name="school"
          value={draft.school}
          onChange={handleChange}
        ></input>
        <label htmlFor="city">City:</label>
        <input
          type="text"
          id="city"
          name="city"
          value={draft.city}
          onChange={handleChange}
        ></input>
        <label htmlFor="country">Country:</label>
        <input
          type="text"
          id="country"
          name="country"
          value={draft.country}
          onChange={handleChange}
        ></input>
        <label htmlFor="startDate">Start Date:</label>
        <input
          type="date"
          id="startDate"
          name="startDate"
          value={draft.startDate}
          onChange={handleChange}
        ></input>
        <label htmlFor="endDate">End Date:</label>
        <input
          type="date"
          id="endDate"
          name="endDate"
          value={draft.endDate}
          onChange={handleChange}
        ></input>
        <button onClick={handleSave}>safe</button>
      </div>
      <div className="presentEntries">
        {savedEdu.map((edu) => (
          <div key={edu.id} className="eduEntry" data-id={edu.id}>
            <p>{edu.degree}</p>
            <p>{edu.school}</p>
            <p>
              {edu.city}, {edu.country}
            </p>
            <p>
              {edu.startDate} – {edu.endDate}
            </p>
            <button className="editButton" onClick={() => handleEdit(edu)}>
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={() => handleDelete(edu.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
