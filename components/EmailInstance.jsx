import "./styles/EmailInstance.css"

function EmailInstance(props) {
  return (
    <article className="email-content">
          <div className="title">
            <h1>{props.selectedEmail.title}</h1>
          </div>
          <header className="email-content--header">
            <div className="avatar"></div>
            <div className="email-info">
              <div className="sender-info">
                <h2>{props.selectedEmail.sender}</h2>
                <em>&lt;{props.selectedEmail.senderEmail}&gt;</em>
              </div>
              <div className="user-info">
                <p>
                  to me <em>&lt;nicolas@boolean.co.uk&gt;</em>
                </p>
              </div>
            </div>
            <div className="date-info">
              <p>{props.date}</p>
            </div>
            <div className="email-action-icons">
              <ul>
                <li>
                  <img className="icon" src={props.backArrow} alt="reply button" />
                </li>
                <li>
                  <img
                    className="icon"
                    src={props.rateStarButton}
                    alt="star button"
                  />
                </li>
                <li>
                  <img
                    className="icon"
                    src={props.rubbishButton}
                    alt="delete button"
                  />
                </li>
              </ul>
            </div>
          </header>
          <section className="email-body">
            <div className="content-text">
              {props.selectedEmail.textContent}
            </div>
            <div className="content">
              <img src={props.selectedEmail.image}/>
            </div>
          </section>
          <section className="email-actions">
            <button>Reply</button>
            <button>Forward</button>
          </section>
        </article>
  )
}

export default EmailInstance