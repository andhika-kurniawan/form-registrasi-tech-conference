import { useState } from 'react'
import './App.css'
import MyFormComponent from './registrasi'

function App() {
  const [formData, setFormData] = useState(null)

  return (
    <div className="App">
      <h1>Registration Form</h1>
      <MyFormComponent />
      {formData && (
        <div className="submitted-data">
          <h2>Submitted Data:</h2>
          <pre>{JSON.stringify(formData, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default App
