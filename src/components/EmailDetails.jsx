
function EmailDetails({ email, onBack }) {
  return (
    <div className="email-details">
      <button onClick={onBack}>← Back to inbox</button>
      <br />
      <br />
      <h2>{email.title}</h2>
      <p><strong>From:</strong> {email.sender}</p>
      <br />
      <hr></hr>
      <br />
      <p><em>Contents of the email</em></p>
    </div>
  );
}

export default EmailDetails;
