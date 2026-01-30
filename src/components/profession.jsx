import { useState } from "react";

export function Profession({ onSaveProf, savedProf, onDeleteProfession }) {
  const [draft, setDraft] = useState({
    jobTitle: "",
    company: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  }

  function handleSave() {
    onSaveProf(draft);

    setDraft({
      id: "",
      jobTitle: "",
      company: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  }

  function handleDelete(id) {
    onDeleteProfession(id);
  }

  function handleEdit(prof) {
    setDraft({
      id: prof.id,
      jobTitle: prof.jobTitle,
      company: prof.company,
      startDate: prof.startDate,
      endDate: prof.endDate,
      description: prof.description,
    });
  }
  return (
    <div className="generalInformation profession">
      <h1>Professional Experience</h1>
      <div className="addNew inputFields">
        <label htmlFor="jobTitle">Job Title:</label>
        <input
          type="text"
          id="jobTitle"
          name="jobTitle"
          value={draft.jobTitle}
          onChange={handleChange}
        ></input>
        <label htmlFor="company">Company:</label>
        <input
          type="text"
          id="company"
          name="company"
          value={draft.company}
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
        <label htmlFor="description">Description:</label>
        <input
          type="text"
          id="description"
          name="description"
          value={draft.description}
          onChange={handleChange}
        ></input>
        <button onClick={handleSave}>safe</button>
      </div>
      <div className="presentEntries">
        {savedProf.map((prof) => (
          <div key={prof.id} className="profEntry" data-id={prof.id}>
            <p>{prof.jobTitle}</p>
            <p>{prof.company}</p>
            <p>
              {prof.startDate} – {prof.endDate}
            </p>
            <p>{prof.description}</p>
            <button className="editButton" onClick={() => handleEdit(prof)}>
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={() => handleDelete(prof.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
