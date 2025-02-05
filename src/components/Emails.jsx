import Email from "./Email"

function Emails(props){
    const { filteredEmails, toggleRead, toggleStar } = props;

    return (
        <>
        
        <ul>
        {filteredEmails.map((email, index) => (
          <Email index={index} key={email.id} email={email} toggleRead={toggleRead} toggleStar={toggleStar} />
        ))}
        </ul>
        
        </>
    )
}

export default Emails;
