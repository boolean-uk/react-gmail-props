import '../styles/emailView.css'

function EmailView({email, setOpenedEmail}){
    return (
        <div className='email-view flex-row'>
            <button onClick={() => setOpenedEmail(null)}> </button>
            <div className='email-body'>
                <h1>{email.title}</h1>
                <h3>Sender: {email.sender}</h3>
                <hr></hr>
                <p>the email message</p>
            </div>
            
        </div>
    )
}

export default EmailView