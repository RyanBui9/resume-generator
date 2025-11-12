import { useState } from 'react'

import './App.css'
import Form from './components/Form.jsx'
import Resume from './components/Resume.jsx'

function App() {
  const [contactDetails, setContactDetails] = useState({
    fullName: "",
    emailAddress: "",
    phoneNumber: ""
  });

  function handleContactChange(e) {
    setContactDetails({
      ...contactDetails,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div className="master-layout">
      <Form onChange={handleContactChange} />
      <Resume fullName={contactDetails.fullName} email={contactDetails.emailAddress} number={contactDetails.phoneNumber} />
    </div>
  )
}

export default App
