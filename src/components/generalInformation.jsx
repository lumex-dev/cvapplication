import "../styles/generalInformation.css";
import { useState } from "react";

function GeneralInformation({ onSaveGeneral }) {
  const [generalDraft, setGeneralDraft] = useState({
    fname: "",
    email: "",
    phone: "",
    place: "",
  });

  function handleGeneralChange(e) {
    const { name, value } = e.target;
    setGeneralDraft((prev) => ({ ...prev, [name]: value }));
    // console.log("draft", generalDraft);
  }

  function handleGeneralSave() {
    onSaveGeneral(generalDraft);
    // console.log("saved", generalSaved);
  }

  return (
    <>
      <div className="generalInformation">
        <h1>General Information</h1>
        <div className="inputFields">
          <label htmlFor="fname">Full name:</label>
          <input
            type="text"
            id="fname"
            name="fname"
            value={generalDraft.fname}
            onChange={handleGeneralChange}
          ></input>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={generalDraft.email}
            onChange={handleGeneralChange}
          ></input>
          <label htmlFor="phone">Phone:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={generalDraft.phone}
            onChange={handleGeneralChange}
          ></input>
          <label htmlFor="place">City:</label>
          <input
            type="text"
            id="place"
            name="place"
            value={generalDraft.place}
            onChange={handleGeneralChange}
          ></input>
          <button onClick={handleGeneralSave}>Safe!</button>
        </div>
      </div>
    </>
  );
}

export default GeneralInformation;
