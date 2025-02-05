import { useState } from 'react'
import NavbarComponent from "./components/Navbar";
import HeaderComponent from "./components/Header";
import initialEmails from './data/emails'
import EmailListComponent from './components/EmailList';


import './styles/App.css'


function App() {
  const [emails, setEmails] = useState(initialEmails)
  const [hideRead, setHideRead] = useState(false)
  const [currentTab, setCurrentTab] = useState('inbox')

  

  return (

  <div className="app">

      <HeaderComponent/>
      <NavbarComponent currentTab={currentTab}  hideRead={hideRead} setCurrentTab={setCurrentTab} setHideRead={setHideRead} emails={emails}/>
      <EmailListComponent emails= {emails} setEmails= {setEmails} hideRead= {hideRead} currentTab = {currentTab} />

    </div>
  )
}

export default App
