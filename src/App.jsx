
import { useEffect, useState } from "react";
import { getProgramStageDataElements, createEvent } from "./dhis2Api";
import "./App.css";

function App() {
  const [dataElements, setDataElements] = useState([]);
  const [organisationUnits, setOrganisationUnits] = useState([]);
  const [selectedOrgUnit, setSelectedOrgUnit] = useState("");
  const [formValues, setFormValues] = useState({});
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
      async function fetchData() {
      try {
        const response = await getProgramStageDataElements();
        const elements =
          response.programStages?.[0]?.programStageDataElements?.map(
            (item) => item.dataElement
          ) || [];
        setDataElements(elements);

        const programOrgUnits = response.organisationUnits || [];
        setOrganisationUnits(programOrgUnits);

        if (programOrgUnits.length > 0) {
          setSelectedOrgUnit(programOrgUnits[0].id);
        }
      } catch (error) {
        console.error("Error fetching metadata:", error);
      }
    }

    fetchData();
  }, []);

  function handleChange(dataElementId, value) {
    setFormValues((prev) => ({
      ...prev,
      [dataElementId]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const dataValues = Object.entries(formValues).map(([dataElement, value]) => ({
        dataElement,
        value,
      }));

      await createEvent(dataValues, eventDate, selectedOrgUnit);
      setMessage("Event submitted successfully to DHIS2.");
    } catch (error) {
      console.error("Error submitting event:", error);
      setMessage("Failed to submit event.");
    }
  }

  function renderField(element) {
    if (element.valueType === "TEXT") {
      return (
        <input
          className="form-input"
          type="text"
          value={formValues[element.id] || ""}
          onChange={(e) => handleChange(element.id, e.target.value)}
        />
      );
    }

    if (element.valueType === "INTEGER") {
      return (
        <input
          className="form-input"
          type="number"
          value={formValues[element.id] || ""}
          onChange={(e) => handleChange(element.id, e.target.value)}
        />
      );
    }

    if (element.valueType === "BOOLEAN") {
      return (
        <select
          className="form-input"
          value={formValues[element.id] || ""}
          onChange={(e) => handleChange(element.id, e.target.value)}
        >
          <option value="">Select</option>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      );
    }

    return (
      <input
        className="form-input"
        type="text"
        value={formValues[element.id] || ""}
        onChange={(e) => handleChange(element.id, e.target.value)}
      />
    );
  }


  return (
    <div className="app-container">
      <div className="form-card">
        <div className="form-header">
          <h1>Malaria Outbreak App</h1>
          <p>Dynamic React form powered by DHIS2 metadata</p>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="horizontal-form-table">
          <div className="table-header">Event Date</div>
          <div className="table-header">Organisation Unit</div>
          {dataElements.map((element) => (
            <div key={`header-${element.id}`} className="table-header">
              {element.name}
            </div>
          ))}

          <div className="table-cell">
            <input
              className="form-input"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              required
            />
          </div>

          <div className="table-cell">
            <select
              className="form-input"
              value={selectedOrgUnit}
              onChange={(e) => setSelectedOrgUnit(e.target.value)}
              required
            >
              <option value="">Select organisation unit</option>
              {organisationUnits.map((ou) => (
                <option key={ou.id} value={ou.id}>
                  {ou.name}
                </option>
              ))}
            </select>
          </div>

          {dataElements.map((element) => (
            <div key={element.id} className="table-cell">
              {renderField(element)}
            </div>
          ))}


          </div>

          <div className="button-row">
            <button type="submit" className="submit-btn">
              Submit to DHIS2
            </button>
          </div>

          {message && <p className="message-text">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default App;