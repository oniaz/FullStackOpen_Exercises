const Header = (props) => <h1>{props.course}</h1>

const Content = ({ parts }) => (
    <div>
        {parts.map(part => <Part part={part} key={part.id}></Part>)}
    </div>
)

const Part = (props) => (
    <p>
        {props.part.name} {props.part.exercises}
    </p>
)

const Total = (props) => <p>Number of exercises {props.total}</p>

const Course = ({ course }) => {
    const total = course.parts.reduce((sum, part) => sum + part.exercises, 0)

    return <>
        <Header course={course.name}></Header>
        <Content parts={course.parts}></Content>
        <Total total={total}></Total>
    </>
}

export default Course