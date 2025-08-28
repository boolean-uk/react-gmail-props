
import ShowEmail from "./Email";

function ShowAllEmails({filteredEmails, toggleRead, toggleStar}){
    return (
        <>
        <main className="emails">
        <ul>
          {filteredEmails.map((email, index) => {
            return <ShowEmail key={email.id || index} email={email} index={index} toggleRead={toggleRead} toggleStar={toggleStar}/>;
        }
          )}
        </ul>
      </main>
    </>
    );
}

export default ShowAllEmails;