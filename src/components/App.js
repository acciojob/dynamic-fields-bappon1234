import React, { useState } from 'react';

function App() {
  const [formFields, setFormFields] = useState([
    { name: '', age: '' },
  ]);

  // Handle input changes for a specific row
  const handleFormChange = (event, index) => {
    const data = [...formFields];
    data[index][event.target.name] = event.target.value;
    setFormFields(data);
  };

  // Add a new Name and Age field pair
  const addFields = () => {
    const newField = { name: '', age: '' };
    setFormFields([...formFields, newField]);
  };

  // Remove a specific field pair by index
  const removeFields = (index) => {
    const data = [...formFields];
    data.splice(index, 1);
    setFormFields(data);
  };

  // Log all collected field data on form submission
  const submit = (e) => {
    e.preventDefault();
    console.log(formFields);
  };

  return (
    <div className="App">
      <form onSubmit={submit}>
        {formFields.map((form, index) => {
          return (
            <div key={index} style={{ marginBottom: '10px' }}>
              <input
                name="name"
                placeholder="Name"
                onChange={(event) => handleFormChange(event, index)}
                value={form.name}
              />
              <input
                name="age"
                placeholder="Age"
                onChange={(event) => handleFormChange(event, index)}
                value={form.age}
              />
              <button type="button" onClick={() => removeFields(index)}>
                Remove
              </button>
            </div>
          );
        })}
        <button type="button" onClick={addFields}>
          Add More..
        </button>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
