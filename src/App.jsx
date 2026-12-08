import { useEffect, useState } from 'react';
import './App.css'
//
import { loadOpenedCalendarFields, openCalendarField } from "./api/calendar";
//
/* const awards = [ "Chocolate",  "Cup of hot cocoa",  "10% discount",  "some little surprises" ]; */

function makeFields() {
  /* const fields = [];
  for (let number = 0; number < 24; number++) { fields.push({ number: number + 1, opened: false, award: null }); }
  return fields; */

  return Array.from(
    { length: 24 },
    (_, index) => ({
      number: index + 1,
      opened: false,
      award: null
    }));
}

function App() {
  const [fields, setFields] = useState(makeFields);
  const [message, setMessage] = useState("");
  const [loadingField, setLoadingField] = useState(null);

  /* function renderFields(fields) {
    const buttons = [];
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i];
      buttons.push(<button type="button" className="calendar-field" key={field.number} onClick={() => handleFieldClick(field.number)}> {field.opened ? field.award : field.number} </button>);
    }
    return buttons;
  } */

  useEffect(() => {
    async function loadOpenedFields() {
      try {
        /* const response = await fetch("http://localhost:3000/api/calendar/opened");
        const result = await response.json(); // ok = { success: true, fieldNumber: ..., award: "..." }, error = { success: false, message: "..." }
        if (!response.ok || !result.success) {
          setMessage(result.message ?? "Could not load calendar.");
          return;
        } */
        const result = await loadOpenedCalendarFields();
        //
        setFields(currentFields =>
          currentFields.map(field => {
            const savedField = result.fields.find(saved => saved.fieldNumber === field.number);
            return savedField ? { ...field, opened: true, award: savedField.award } : field;
          })
        );  /*[{ number: 1-24,  opened: false, award: null}, x24]*/

      } catch (error) {
        //setMessage("Could not connect to the server.");
        setMessage(error.message || "Could not connect to the server.");

        console.error(error);
      }
    }

    loadOpenedFields();
  }, []);

  //function handleFieldClick(fieldNumber) {
  async function handleFieldClick(fieldNumber) {
    //
    /* const currentDay = new Date().getDate();
    if (fieldNumber > currentDay) {      setMessage("This field is not available yet.");      return;    }
    const selectedField = fields.find((field) => field.number === fieldNumber);
    if (selectedField.opened) {      setMessage("This field is already open.");      return;    }
    setFields((currentFields) => currentFields.map((field) => field.number === fieldNumber ? { ...field, opened: true, award: chooseRandomAward() } : field)); */
    //
    if (loadingField !== null) {
      return;
    }
    setLoadingField(fieldNumber);
    //
    setMessage("");
    //
    try {
      /* const response = await fetch(`http://localhost:3000/api/calendar/${fieldNumber}/open`, { method: "POST" });
      const result = await response.json(); // ok = { success: true, fieldNumber: ..., award: "..." }, error = { success: false, message: "..." }
      if (!response.ok || !result.success) {        setMessage(result.message ?? "Could not open this field.");        return;      } */
      //
      const result = await openCalendarField(fieldNumber);
      //
      setFields(currentFields =>
        currentFields.map(field =>
          field.number === fieldNumber ? { ...field, opened: true, award: result.award } : field));  /*[{ number: 1-24,  opened: ..., award: "..."}, x24]*/

    } catch (error) {
      //setMessage("Could not connect to the server.");
      setMessage(error.message || "Could not connect to the server.");

      console.error(error);
    }
    finally {
      setLoadingField(null)
    }
  }

  return (
    <main>
      <h1>Advent calendar</h1>
      <div className='calendar-grid'> {

        //fields.map(field => (<button type="button" className="calendar-field" key={field.number} onClick={() => handleFieldClick(field.number)}> {field.opened ? field.award : field.number} </button>))

        fields.map(field =>
        (<button type="button" className="calendar-field" key={field.number}
          disabled={loadingField !== null}
          onClick={() =>
            handleFieldClick(field.number)}>
          {field.opened ? field.award : field.number}
        </button>)
        )
        //renderFields(fields)
      } </div>
      {message && <p>{message}</p>}
    </main>
  );
}
/* function chooseRandomAward() {  return awards[Math.floor(Math.random() * awards.length)]; } */
export default App;