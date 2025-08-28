function Email({key, email, toggleRead, toggleStar, setOpenedEmail}) {
    return (
        <li
              key={key}
              className={`email ${email.read ? 'read' : 'unread'}`}
            >
              <div className="select">
                <input
                  className="select-checkbox"
                  type="checkbox"
                  checked={email.read}
                  onChange={() => toggleRead(email)}
                />
              </div>
              <div className="star">
                <input
                  className="star-checkbox"
                  type="checkbox"
                  checked={email.starred}
                  onChange={() => toggleStar(email)}
                />
              </div>
              <div className="email-info" onClick={() => setOpenedEmail(email)}>
                <div className="sender">{email.sender}</div>
                <div className="title">{email.title}</div>
              </div>
            </li>
    )
}

export default Email