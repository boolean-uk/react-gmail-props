
import Email from './Email'

function Emails({filteredEmails, toggleRead, toggleStar, onSelectEmail}) {

  return (
    <ul>
      {filteredEmails.map((email, index) => (
        <Email key={index} email={email} toggleRead={toggleRead} toggleStar={toggleStar} onSelectEmail={onSelectEmail}/>
      ))}
    </ul>
  );
}

export default Emails;