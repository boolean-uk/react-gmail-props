import { useState } from 'react'

import backArrow from './assets/icons/back-arrow.png'
import downloadButton from './assets/icons/download-button.png'
import rateStarButton from './assets/icons/rate-star-button.png'
import rubbishButton from './assets/icons/rubbish-bin-delete-button.png'


import initialEmails from './data/emails'
import Emails from '../components/Emails'
import Header from '../components/Header'
import LeftMenu from '../components/LeftMenu'

import './styles/App.css'
import EmailInstance from '../components/EmailInstance'
//import emails from './data/emails'

const getReadEmails = emails => emails.filter(email => !email.read)

const getStarredEmails = emails => emails.filter(email => email.starred)

function App() {
  const [emails, setEmails] = useState(initialEmails)
  const [hideRead, setHideRead] = useState(false)
  const [currentTab, setCurrentTab] = useState('inbox')
  const [showEmail, setShowEmail] = useState(false)
  const [showEmails, setShowEmails] = useState(true)
  const [selectedEmail, setSelectedEmail] = useState(null)

  const unreadEmails = emails.filter(email => !email.read)
  const starredEmails = emails.filter(email => email.starred)

  const getSearchEmails = search => {var searched = emails.filter(email => email.title.toLowerCase().includes(search.toLowerCase())); setEmails(searched); if (search.length === 0) {setEmails(initialEmails)}}

  const toggleStar = targetEmail => {
    const updatedEmails = emails =>
      emails.map(email =>
        email.id === targetEmail.id
          ? { ...email, starred: !email.starred }
          : email
      )
    setEmails(updatedEmails)
  }

  const toggleRead = targetEmail => {
    const updatedEmails = emails =>
      emails.map(email =>
        email.id === targetEmail.id ? { ...email, read: !email.read } : email
      )
    setEmails(updatedEmails)
  }

  let filteredEmails = emails

  if (hideRead) filteredEmails = getReadEmails(filteredEmails)

  if (currentTab === 'starred')
    filteredEmails = getStarredEmails(filteredEmails)

  return (
    <div className="app">
      <Header
      getSearchEmails={getSearchEmails}
      />
      <LeftMenu
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        unreadEmails={unreadEmails}
        starredEmails={starredEmails}
        hideRead={hideRead}
        setHideRead={setHideRead}
        setShowEmails={setShowEmails}
        setShowEmail={setShowEmail}
      />
      {showEmails && <Emails
        filteredEmails={filteredEmails}
        setCurrentTab={setCurrentTab}
        toggleRead={toggleRead}
        toggleStar={toggleStar}
        setShowEmail={setShowEmail}
        setShowEmails={setShowEmails}
        selectedEmail={setSelectedEmail}
      />}  
        {showEmail && <EmailInstance  
        rubbishButton={rubbishButton}
        backArrow={backArrow}
        rateStarButton={rateStarButton}
        downloadButton={downloadButton}
        selectedEmail={selectedEmail}/>}
    </div>
  )
}

export default App
