import Email from "./Email"
import '../styles/email.css'

function Emails ({filteredEmails, toggleStar, toggleRead, setOpenedEmail}) {
    return (
        <ul>
          {filteredEmails.map((email, index) => (
            <Email key={index} email={email} toggleRead={toggleRead} toggleStar={toggleStar} setOpenedEmail={setOpenedEmail}/>
          ))}
        </ul>
    )
}

export default Emails