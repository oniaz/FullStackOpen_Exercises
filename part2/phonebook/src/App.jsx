import { useState } from 'react'

const NameCard = ({ name, number }) => {
  return <li>{name} {number}</li>
}

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-1234567' }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const handleNewName = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNewNumber = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const addNewPerson = (event) => {
    event.preventDefault()
    if (persons.some(person => person.name === newName)) {
      // console.log("found")
      alert(`${newName} is already added to phonebook`)
      return
    }
    // console.log("not found");
    const personObject = { name: newName, number: newNumber }
    setPersons(persons.concat(personObject))
    setNewName('')
    setNewNumber('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>name: <input value={newName} onChange={handleNewName} /></div>
        <div>number: <input value={newNumber} onChange={handleNewNumber} /></div>
        <div>
          <button type="submit" onClick={addNewPerson}>add</button>
        </div>
        <div>debug: {newName} {newNumber}</div>
      </form>
      <h2>Numbers</h2>
      <ul>
        {persons.map((person) => <NameCard name={person.name} number={person.number} key={person.name}></NameCard>)}
      </ul>
    </div>
  )
}

export default App