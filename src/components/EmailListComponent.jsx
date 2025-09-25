import EmailItem from "./EmailComponent";

function EmailList(props){
    const filteredEmails = props.filteredEmails;
    const setEmails = props.setEmails;

    function toggleStar(targetEmail) {
        setEmails(currentEmails => {
            return currentEmails.map(email => {
                if (email.id === targetEmail.id) {
                    return { ...email, starred: !email.starred };
                }
                return email;
            });
        });
    }

    function toggleRead(targetEmail) {
        setEmails(currentEmails => {
            return currentEmails.map(email => {
                if (email.id === targetEmail.id) {
                    return { ...email, read: !email.read };
                }
                return email;
            });
        });
    }

    return (
        <main className="emails">
            <ul>
            {filteredEmails.map((email, index) => (
               <EmailItem key={index} setEmails={setEmails} email={email} toggleRead={toggleRead} toggleStar={toggleStar} setOpenEmail={props.setOpenEmail} />
             ))}
            </ul>
        </main>
    );
}

export default EmailList;