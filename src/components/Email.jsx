function Email({ email, toggleRead, toggleStar, openEmail }) {
    return (
        <li className={`email ${email.read ? "read" : "unread"}`}>
            <div className="select">
                <input
                    type="checkbox"
                    className="select-checkbox"
                    checked={email.read}
                    onChange={(e) => {
                        e.stopPropagation();
                        toggleRead(email);
                    }}
                />
            </div>

            <div className="star">
                <input
                    type="checkbox"
                    className="star-checkbox"
                    checked={email.starred}
                    onChange={(e) => {
                        e.stopPropagation();
                        toggleStar(email);
                    }}
                />
            </div>

            <div className="email-info" onClick={openEmail}>
                <div className="sender">{email.sender}</div>
                <div className="title">{email.title}</div>
            </div>
        </li>
    )
}

export default Email
