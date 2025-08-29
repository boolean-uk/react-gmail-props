import Email from "./Email"
import "./styles/Emails.css"

function Emails(props) {
  return (
    <>
    <main className="emails">
        <ul>
          {props.filteredEmails.map((email, index) => (
            <li
              key={index} onClick={() => {props.setShowEmails(false); props.setShowEmail(true); props.selectedEmail(email)}}           
            >
                <Email 
                    email={email}
                    toggleRead={props.toggleRead}
                    toggleStar={props.toggleStar}
                    isRead={email.read}
                />
            </li>
          ))}
        </ul>
      </main>
    </>
)
}

export default Emails