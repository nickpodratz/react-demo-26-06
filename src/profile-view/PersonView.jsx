import Card from "../Card"

export function PersonView({ person }) {
    return (
        <Card>
            <NameTitle name={person.name} />
            <AgeParagraph age={person.age} />
            <HeightParagraph height={person.height} />
        </Card>
    )
}

function NameTitle({ name }){
    const fullName = `${name.first} ${name.last}`
    return <h1 className="text-2xl pb-4 pt-2 text-purple-600">{fullName}</h1>
}

function AgeParagraph({ age }) {
    return <p className="pb-0.5">The person is {age} years old.</p>
}

function HeightParagraph({ height }) {
    return <p>The person is {height} cm tall.</p>
}