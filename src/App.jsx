import { useState } from 'react';
import './App.css'

const awards = [
  "Chocolate",
  "Cup of hot cocoa",
  "10% discount",
  "some little surprises",
];

function makeFields() {
  /**
   * [ {number: 1, opened: false, award: null}, 
   * {number: 2, opened: false, award: null}, 
   * {number: 3,  opened: true,  award: "10% discount"},
   * ...]
   */

  /* const fields = [];
  for (let number = 0; number < 24; number++) {
    const field = {
      number: number + 1,
      opened: false,
      award: null,
    };
    fields.push(field);
  }
  return fields; */

  return Array.from({ length: 24 }, (_, index) => ({
    number: index + 1,
    opened: false,
    award: null,
  }));
}


function App() {
  const [fields, setFields] = useState(makeFields);
  const [message, setMessage] = useState("");

  /* function renderFields(fields) {
    const buttons = [];
    for (let i = 0; i < fields.length; i++) {
      const field = fields[i];

      // const btn = <button type="button" className="calendar-field" key={field.number}>        {field.number}      </button>;

      const btn = <button type="button" className="calendar-field" key={field.number} onClick={() => handleFieldClick(field.number)}>
        {field.opened ? field.award : field.number}
      </button>;

      buttons.push(btn);
    }
    return buttons;
  } */

  function handleFieldClick(fieldNumber) {
    //
    const today = new Date();
    const currentDay = today.getDate();

    if (fieldNumber > currentDay) {
      //if (fieldNumber == currentDay) {
      //
      // Field is not available yet
      setMessage("This field is not available yet.");
      //
      return;
    }
    //
    const selectedField = fields.find(
      (field) => field.number === fieldNumber
    );

    if (selectedField.opened) {
      //
      setMessage("This field is already open.");
      //
      return
    }

    const randomIndex = Math.floor(Math.random() * awards.length)
    const chosenAward = awards[randomIndex]

    setFields((currentFields) =>
      currentFields.map((field) =>
        field.number === fieldNumber
          ? { ...field, opened: true, award: chosenAward }
          : field
      )
    )
    //
    setMessage("");
    //
  }

  return (
    <main>
      <h1>Advent calendar</h1>

      <div className='calendar-grid'>
        {
          /* fields.map(field => (
            <button type='button' className='calendar-field' key={field.number}>
              {field.number}
            </button>
          )) */

          fields.map(field => (
            <button type="button" className="calendar-field" key={field.number} onClick={() => handleFieldClick(field.number)}>
              {field.opened ? field.award : field.number}
            </button>
          ))

          //renderFields(fields)
        }
      </div>
      {message && <p>{message}</p>}
    </main>
  )
}

export default App