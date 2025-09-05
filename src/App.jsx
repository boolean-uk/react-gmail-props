import { useState } from 'react'
import initialEmails from './data/emails'
import './styles/App.css'

import Header from './components/Header_component';
import LeftMenu from './components/LeftMenu_component';
import Emails from './components/Emails_component';
import EmailView from './components/EmailView_component';
import EmailOrList from './components/EmailOrList_component';

import backArrow from './data/icons/back-arrow.png'
import downloadButton from './data/icons/download-button.png'
import rateStarButton from './data/icons/rate-star-button.png'
import rubbishButton from './data/icons/rubbish-bin-delete-button.png'
import flaticonWelcomeImage from './data/icons/flaticon-welcome-image.png'

const getReadEmails = emails => emails.filter(email => !email.read)

const getStarredEmails = emails => emails.filter(email => email.starred)

function App() {
  const [emails, setEmails] = useState(initialEmails)
  const [hideRead, setHideRead] = useState(false)
  const [currentTab, setCurrentTab] = useState('inbox')
  const [currentEmail, setCurrentEmail] = useState({
    header: "",
    senderName: "",
    senderEmail: "",
    receiverEmail: "",
    dateAndTime: "",
    emailContent: "",
});

  const unreadEmails = emails.filter(email => !email.read)
  const starredEmails = emails.filter(email => email.starred)


  const [isEmail, toggleIsEmail] = useState(false);
  //let isEmail = useState(true)

  const changeState = (selectedEmail) => {
    console.log("changeState");
    

    if(selectedEmail) {
      setCurrentEmail({
        header: selectedEmail.title,
        senderName: selectedEmail.sender,
        senderEmail: `${selectedEmail.sender}@email.com`,
        receiverEmail: `johan`,
    })
  }
    
    toggleIsEmail(!isEmail)
    
  }

  

  const toggleStar = (targetEmail) => {
    console.log("toggleStar");
    
    const updatedEmails = emails =>
      emails.map(email =>
        email.id === targetEmail.id
          ? { ...email, starred: !email.starred }
          : email
      )
    setEmails(updatedEmails)
  }

  const toggleRead = (targetEmail) => {
    console.log("toggleRead");
    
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
      <header className="header">
        <div className="left-menu">
          <svg className="menu-icon" focusable="false" viewBox="0 0 24 24">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"></path>
          </svg>

          <img
            src="https://ssl.gstatic.com/ui/v1/icons/mail/rfr/logo_gmail_lockup_default_1x_r2.png"
            alt="gmail logo" 
            onClick={changeState}
          />
        </div>

        <div className="search">
          <input className="search-bar" placeholder="Search mail" />
        </div>
      </header>
      <LeftMenu currentTab={currentTab} setCurrentTab={setCurrentTab} unreadEmails={unreadEmails} starredEmails={starredEmails} hideRead={hideRead} setHideRead={setHideRead} unreadEmailsLength={unreadEmails.length} starredEmailsLength={starredEmails.length}/>
      
       <main className="emails">

        <EmailOrList isEmail={isEmail} changeState={changeState} toggleIsEmail={toggleIsEmail} backArrow={backArrow} downloadButton={downloadButton} flaticonWelcomeImage={flaticonWelcomeImage} rateStarButton={rateStarButton} rubbishButton={rubbishButton} filteredEmails={filteredEmails} toggleRead={toggleRead} toggleStar={toggleStar} currentEmail={currentEmail} setCurrentEmail={setCurrentEmail}/>

        

        

        {/*  */}
        
      </main>

      
    </div>
  )
}

export default App