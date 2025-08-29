import "./styles/Email.css"

function Email(props) {
  return (

            <div className={`email-component ${props.isRead ? 'read' : 'unread'}`}>
            
              <div className="select">
                <input
                  className="select-checkbox"
                  type="checkbox"
                  checked={props.email.read}
                  onChange={() => props.toggleRead(props.email)}
                />
              </div>
              <div className="star">
                <input
                  className="star-checkbox"
                  type="checkbox"
                  checked={props.email.starred}
                  onChange={() => props.toggleStar(props.email)}
                />
              </div>
              <div className="sender">{props.email.sender}</div>
              <div className="title">{props.email.title}</div>
              </div>
    
  )
}

export default Email