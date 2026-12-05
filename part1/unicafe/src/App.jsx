import { useState } from 'react'


const Button = ({ text, onClick }) => {
  return <button onClick={onClick}>{text}</button>
}

const Statistics = ({ good, neutral, bad }) => {
  // console.log(good)
  // console.log(bad)
  // console.log(neutral)
  if (good + bad + neutral == 0) {
    return <p>No feedback given</p>
  }
  return <>
    good {good}
    <br></br>
    neutral {neutral}
    <br></br>
    bad {bad}
    <br></br>
    all {good + neutral + bad}
    <br></br>
    average {good + neutral + bad === 0 ? 0 : (good - bad) / (good + neutral + bad)}
    <br></br>
    positive {good + neutral + bad === 0 ? 0 : (good / (good + neutral + bad)) * 100}%
  </>
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleClick = (category) => {
    const func = () => {
      console.log(category)
      if (category == "good") setGood(good + 1)
      else if (category == "neutral") setNeutral(neutral + 1)
      else if (category == "bad") setBad(bad + 1)
    }
    return func
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button text="good" onClick={handleClick("good")}></Button>
      <Button text="neutral" onClick={handleClick("neutral")}></Button>
      <Button text="bad" onClick={handleClick("bad")}></Button>

      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App