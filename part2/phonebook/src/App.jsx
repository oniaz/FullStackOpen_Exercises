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
  const [notificationMessage, setNotificationMessage] = useState(null);
  const [notificationColor, setNotificationColor] = useState('green');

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
      personsService
        .update(existingPerson.id, updatedPerson)
        .then((updatedData) => {
          setPersons(
            persons.map((person) =>
              person.id === updatedData.id ? updatedData : person,
            ),
          );
          setNotificationMessage(
            `Successfully updated the phone number for '${updatedData.name}'`,
          );
          setNotificationColor("green")
          setTimeout(() => {
            setNotificationMessage(null);
          }, 5000);
        })
        .catch(() => {
          setNotificationMessage(
            `Information of '${existingPerson.name}' has already been removed from server`,
          );
          setNotificationColor("red");
          setPersons(persons.filter((person) => person.id !== existingPerson.id));

          setTimeout(() => {
            setNotificationMessage(null);
          }, 5000);
        });
    } else {
      const personObject = {
        name: newName,
        number: newNumber,
      };

      personsService
        .create(personObject)
        .then((newPerson) => {
          setPersons(persons.concat(newPerson));
          setNewName("");
          setNewNumber("");
          setNotificationMessage(`Successfully added '${newPerson.name}'`);
          setNotificationColor("green")
          setTimeout(() => {
            setNotificationMessage(null);
          }, 5000);
        });
    }
  };

  const deletePerson = (id, name) => {
    const confirmed = window.confirm(`Delete ${name}?`);
    if (confirmed) {
      personsService.remove(id)
        .then((deletedPerson) => {
          setPersons(persons.filter((person) => person.id !== deletedPerson.id));
          setNotificationMessage(`Successfully deleted '${deletedPerson.name}'`);
          setNotificationColor("green")
          setTimeout(() => {
            setNotificationMessage(null);
          }, 5000);
        })
        .catch(() => {
          setNotificationMessage(
            `Information of '${name}' has already been removed from server`,
          );
          setNotificationColor("red");
          setPersons(persons.filter((person) => person.id !== id));

          setTimeout(() => {
            setNotificationMessage(null);
          }, 5000);
        });
    }
  };

  return (
    <div>
      <Notification message={notificationMessage} color={notificationColor} />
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
}
export default App;
