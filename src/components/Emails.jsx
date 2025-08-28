import Email from "./Email.jsx"

function Emails({ emails, toggleRead, toggleStar, openEmail }) {
    return (
        <ul>
            {emails.map((email) => (
                <Email
                    key={email.id}
                    email={email}
                    toggleRead={toggleRead}
                    toggleStar={toggleStar}
                    openEmail={() => openEmail(email)}
                />
            ))}
        </ul>
    )
}

export default Emails
