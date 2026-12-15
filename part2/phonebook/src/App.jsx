import { useState } from 'react'

const NameCard = ({ name }) => {
  return <li>{name}</li>
}

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ])
  const [newName, setNewName] = useState('')

  const handleNewName = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const addNewPerson = (event) => {
    event.preventDefault()
    if (persons.some(person => person.name === newName)) {
      // console.log("found")
      alert(`${newName} is already added to phonebook`)
      return
    }
    // console.log("not found");
    const personObject = { name: newName, }
    setPersons(persons.concat(personObject))
    setNewName('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>
          name: <input value={newName} onChange={handleNewName} />
        </div>
        <div>
          <button type="submit" onClick={addNewPerson}>add</button>
        </div>
        <div>debug: {newName}</div>
      </form>
      <h2>Numbers</h2>
      <ul>
      {persons.map((person) => <NameCard name={person.name} key={person.name}></NameCard>)}
      </ul>
    </div>
  )
}

export default App