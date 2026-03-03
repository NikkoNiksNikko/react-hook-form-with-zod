import ReactHookForm from "./components/react-hook-form"
import ReactHookFormWithZod from "./components/react-hook-form-with-zod"
import SimpleForm from "./components/simple-form"

function App() {

  return (
    <div>
      <h1>React Hook Form Tutorial</h1>
      {/* <SimpleForm /> */}
      {/* <ReactHookForm/> */}
      <ReactHookFormWithZod />
    </div>
  )
}

export default App
