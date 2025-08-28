function EmailView({ email, goBack }) {
    return (
        <div className="email-view">
            <button onClick={goBack}>Back</button>
            <h2>{email.title}</h2>
            <p><strong>From:</strong> {email.sender}</p>
            <p>{email.body || "No content available"}</p>
        </div>
    )
}

export default EmailView
