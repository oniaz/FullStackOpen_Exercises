const Header = (props) => {
  return <h1>{props.course}</h1>
}

const Total = (props) => {
  return <p>Number of exercises {props.total}</p>
}

const Part = (props) => {
  // console.log(props)
  return (
    <p>
      {props.part.name} {props.part.exercises}
    </p>
  )
}

const Content = (props) => {
  // console.log(props)
  return (<div>
    <Part part={props.content[0]}> </Part>
    <Part part={props.content[1]}> </Part>
    <Part part={props.content[2]}> </Part>
  </div>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }

  return (
    <div>
      <Header course={course}></Header>
      <Content content={[part1, part2, part3]}></Content>
      <Total total={part1.exercises + part2.exercises + part3.exercises}></Total>
    </div>
  )
}

export default App