import { useState } from "react";
import "./App.css";
import GeneralInformation from "./components/generalInformation.jsx";
import { Preview } from "./components/preview.jsx";
import { Education } from "./components/education.jsx";
import { Profession } from "./components/profession.jsx";

import { educationTestData } from "./data/education.js";
import { generalTestData } from "./data/general.js";
import { professionalTestData } from "./data/profession.js";

// const [savedEdu, setSavedEdu] = useState(educationTestData);

function App() {
  const [generalSaved, setGeneralSaved] = useState(generalTestData);

  //Education Start
  const [savedEdu, setSavedEdu] = useState(educationTestData);

  function handleSaveEducation(entry) {
    if (entry.id) {
      setSavedEdu((prev) =>
        prev.map((edu) => (edu.id === entry.id ? entry : edu)),
      );
      return;
    }

    const entryWithId = {
      id: Date.now(),
      ...entry,
    };

    setSavedEdu((prev) => [...prev, entryWithId]);
    // console.log("saved", generalSaved);
  }

  function handleDeleteEducation(id) {
    setSavedEdu((prev) => prev.filter((edu) => edu.id !== id));
  }
  //Education End

  //Profession Start
  const [savedProf, setSavedProf] = useState(professionalTestData);

  function handleSaveProfession(entry) {
    if (entry.id) {
      setSavedProf((prev) =>
        prev.map((prof) => (prof.id === entry.id ? entry : prof)),
      );
      return;
    }

    const entryWithId = {
      id: Date.now(),
      ...entry,
    };
    setSavedProf((prev) => [...prev, entryWithId]);
  }

  function handleDeleteProfession(id) {
    setSavedProf((prev) => prev.filter((prof) => prof.id !== id));
  }

  //Profession End
  return (
    <>
      <div className="appLayout">
        <div className="formArea">
          <GeneralInformation onSaveGeneral={setGeneralSaved} />
          <Education
            onSaveEdu={handleSaveEducation}
            onDeleteEducation={handleDeleteEducation}
            savedEdu={savedEdu}
          />
          <Profession
            onSaveProf={handleSaveProfession}
            savedProf={savedProf}
            onDeleteProfession={handleDeleteProfession}
          />
        </div>
        <div className="previewArea">
          <Preview
            generalSaved={generalSaved}
            SavedEdu={savedEdu}
            savedProf={savedProf}
          />
        </div>
      </div>
    </>
  );
}

export default App;
