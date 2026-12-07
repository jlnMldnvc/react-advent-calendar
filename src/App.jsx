import { useEffect, useState } from 'react';
import './App.css'

/* const awards = [ "Chocolate",  "Cup of hot cocoa",  "10% discount",  "some little surprises" ]; */

function makeFields() {

  /* const fields = [];
  for (let number = 0; number < 24; number++) {
    fields.push({ number: number + 1, opened: false, award: null });
  }
  return fields; */

  return Array.from({ length: 24 }, (_, index) => ({ number: index + 1, opened: false, award: null }));
}

function App() {
  const [fields, setFields] = useState(makeFields);
  const [message, setMessage] = useState("");

  /* function renderFields(fields) {
    const buttons = [];
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i];
      //const btn = <button type="button" className="calendar-field" key={field.number}> {field.number} </button>;
      const btn = <button type="button" className="calendar-field" key={field.number} onClick={() => handleFieldClick(field.number)}> {field.opened ? field.award : field.number} </button>;
      buttons.push(btn);
    }
    return buttons;
  } */

  useEffect(() => {
    async function loadOpenedFields() {
      try {
        const response = await fetch("http://localhost:3000/api/calendar/opened");
        const result = await response.json();
        if (!response.ok || !result.success) {
          setMessage(result.message ?? "Could not load calendar.");
          return;
        }

        setFields((currentFields) =>
          currentFields.map((field) => {
            const savedField = result.fields.find((saved) => saved.fieldNumber === field.number);
            return savedField ? { ...field, opened: true, award: savedField.award } : field;
          })
        );
      } catch (error) {
        setMessage("Could not connect to the server.");
        console.error(error);
      }
    }

    loadOpenedFields();
  }, []);

  //function handleFieldClick(fieldNumber) {
  async function handleFieldClick(fieldNumber) {
    //
    /* const today = new Date();
    const currentDay = today.getDate();
    if (fieldNumber > currentDay) {      setMessage("This field is not available yet.");      return;    }
    //
    const selectedField = fields.find((field) => field.number === fieldNumber);
    if (selectedField.opened) {      setMessage("This field is already open.");      return;    }

    // const randomIndex = Math.floor(Math.random() * awards.length)
    //const chosenAward = awards[randomIndex]

    const chosenAward = chooseRandomAward();
    setFields((currentFields) => currentFields.map((field) => field.number === fieldNumber ? { ...field, opened: true, award: chosenAward } : field)); */
    //
    setMessage("");
    //
    try {
      const response = await fetch(`http://localhost:3000/api/calendar/${fieldNumber}/open`, { method: "POST" });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setMessage(result.message ?? "Could not open this field.");
        return;
      }
      setFields((currentFields) => currentFields.map((field) => field.number === fieldNumber ? { ...field, opened: true, award: result.award } : field));
    } catch (error) {
      setMessage("Could not connect to the server.");
      console.error(error);
    }
  }

  return (
    <main>
      <h1>Advent calendar</h1>

      <div className='calendar-grid'>
        {
          /* fields.map(field => ( <button type='button' className='calendar-field' key={field.number}> {field.number} </button> )) */
          fields.map(field => (<button type="button" className="calendar-field" key={field.number} onClick={() => handleFieldClick(field.number)}> {field.opened ? field.award : field.number} </button>))

          //renderFields(fields)
        }
      </div>
      {message && <p>{message}</p>}
    </main>
  )
}

/* function chooseRandomAward() {
  const randomIndex = Math.floor(Math.random() * awards.length);
  return awards[randomIndex];
} */

export default App