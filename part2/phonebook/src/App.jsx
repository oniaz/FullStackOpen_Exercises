import { useEffect, useState } from "react";
import personsService from "./services/persons";
import Notification from "./components/Notification";

const Filter = ({ searchTerm, handleSearch }) => {
  return (
    <div>
      filter shown with <input value={searchTerm} onChange={handleSearch} />
    </div>
  );
};

const PersonForm = ({
  addNewPerson,
  newName,
  handleNewName,
  newNumber,
  handleNewNumber,
}) => {
  return (
    <form onSubmit={addNewPerson}>
      <div>
        name: <input value={newName} onChange={handleNewName} />
      </div>
      <div>
        number: <input value={newNumber} onChange={handleNewNumber} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
};

const Persons = ({ personsToShow, deletePerson }) => {
  return (
    <ul>
      {personsToShow.map((person) => (
        <NameCard
          name={person.name}
          number={person.number}
          key={person.id}
          id={person.id}
          deletePerson={deletePerson}
        ></NameCard>
      ))}
    </ul>
  );
};

const NameCard = ({ name, number, id, deletePerson }) => {
  return (
    <li>
      {name} {number}
      <button onClick={() => deletePerson(id, name)}>delete</button>
    </li>
  );
};

const App = () => {
  const [persons, setPersons] = useState([
    // { name: "Arto Hellas", number: "040-123456", id: 1 },
    // { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    // { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    // { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);

  const fetchPersons = () => {
    personsService
      .getAll()
      .then((initialPersons) => setPersons(initialPersons));
  };

  useEffect(fetchPersons, []);

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  const handleNewName = (event) => {
    // console.log(event.target.value);
    setNewName(event.target.value);
  };

  const handleNewNumber = (event) => {
    // console.log(event.target.value);
    setNewNumber(event.target.value);
  };

  const handleSearch = (event) => {
    // console.log(`Searching for ${event.target.value}`);
    setSearchTerm(event.target.value);
  };

  const addNewPerson = (event) => {
    event.preventDefault();
    const existingPerson = persons.find((person) => person.name === newName);
    if (existingPerson) {
      const updatedPerson = { ...existingPerson, number: newNumber };
      // alert(`${newName} is already added to phonebook`);
      personsService
        .update(existingPerson.id, updatedPerson)
        .then((updatedData) => {
          setPersons(
            persons.map((person) =>
              person.id === updatedData.id ? updatedData : person,
            ),
          );
          setErrorMessage(
            `Successfully updated the phone number for '${updatedData.name}'`,
          );
          setTimeout(() => {
            setErrorMessage(null);
          }, 5000);
        });
      return;
    }

    const personObject = {
      name: newName,
      number: newNumber,
      // id: String(persons.length + 1),
    };

    personsService.create(personObject)
      .then((newPerson) => {
        setPersons(persons.concat(newPerson));
        setNewName("");
        setNewNumber("");
        setErrorMessage(
          `Successfully added '${newPerson.name}'`,
        );
        setTimeout(() => {
          setErrorMessage(null);
        }, 5000);
      });
  };

  const deletePerson = (id, name) => {
    const confirmed = window.confirm(`Delete ${name}?`);
    if (confirmed) {
      personsService.remove(id).then((deletedPerson) => {
        setPersons(persons.filter((person) => person.id !== deletedPerson.id));
        setErrorMessage(
          `Successfully deleted '${deletedPerson.name}'`,
        );
        setTimeout(() => {
          setErrorMessage(null);
        }, 5000);
      });
    }
  };

  return (
    <div>
      <Notification message={errorMessage} />
      <h2>Phonebook</h2>
      <Filter searchTerm={searchTerm} handleSearch={handleSearch}></Filter>
      <h3>add new</h3>
      <PersonForm
        addNewPerson={addNewPerson}
        newName={newName}
        handleNewName={handleNewName}
        newNumber={newNumber}
        handleNewNumber={handleNewNumber}
      ></PersonForm>
      <h3>Numbers</h3>
      <Persons
        personsToShow={personsToShow}
        deletePerson={deletePerson}
      ></Persons>
    </div>
  );
};

export default App;
