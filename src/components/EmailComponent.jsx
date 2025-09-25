function EmailItem(props){

    let email = props.email ;
    let index = props.index;

    return (
        <li
        key={index}
        className={`email ${email.read ? 'read' : 'unread'}`}
        onClick={() => props.setOpenEmail(email)}
        >
            <div className="select" onClick={(e) => {
                e.stopPropagation();
                props.toggleRead(email);
            }}>
                <input
                className="select-checkbox"
                type="checkbox"
                checked={email.read}
                readOnly
                />
            </div>
            <div className="star" onClick={(e) => {
                e.stopPropagation();
                props.toggleStar(email);
            }}>
                <input
                className="star-checkbox"
                type="checkbox"
                checked={email.starred}
                readOnly
                />
            </div>
            <div className="sender">{email.sender}</div>
            <div className="title">{email.title}</div>
        </li>
    );
}

export default EmailItem;