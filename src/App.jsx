import react from "./assets/react.svg"
import { Hello } from "./Hello"
import { person } from "./examples/modules"
import { PersonView } from "./ProfileView/PersonView"
import Image from "./Image"
import ProfileImage from "./ProfileImage"
import userProfile from "./assets/profile-image.jpg"
import GridExample from "./GridExample"
import GridExample from "./GridExample"
import GridExample from "./GridExample"
import GridExample from "./GridExample"

function App() {
  return (
    <div>
      <h1 className="text-4xl mt-4 pb-4">Hello, Syntax!</h1>
      <p className="pb-2">This is our first paragraph.</p>
      <Image src={react} />
      <ProfileImage src={userProfile} />
      <hr />
      <Hello name={person.name} age={person.age} />
      <Hello name={{last: "Zimmermann"}} age={90} />
      <PersonView person={person} />
      <GridExample />
    </div>
  )
}

export default App
