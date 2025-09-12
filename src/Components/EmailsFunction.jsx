
import EmailFunction from './EmailFunction';

function EmailsFunction({ filteredEmails, toggleRead, toggleStar}) {
  return (
    <>
        <ul>
          {filteredEmails.map((email, index) => (
                <EmailFunction key={index} email={email} toggleRead={toggleRead} toggleStar={toggleStar} />
          ))}
        </ul>
    </>
  );
}

export default EmailsFunction;