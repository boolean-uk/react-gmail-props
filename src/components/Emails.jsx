import Email from "./Email"

function Emails({toggleStar, filteredEmails, toggleRead}){
    return(
      <main className="emails">
        <ul>
          {filteredEmails.map((email, index) => (
            <Email
                key={email.id}
                email={email}
                index={index}
                toggleStar={toggleStar}
                toggleRead={toggleRead}
            />
          ))}
        </ul>
      </main>
    )
}

export default Emails;