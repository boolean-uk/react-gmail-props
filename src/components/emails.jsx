import Email from './email'

function Emails({filteredEmails, toggleRead, toggleStar, toggleView}) {
    
    return (<>

    
        <main className="emails">
        <ul>
          {filteredEmails.map((email1, index) => (
            <>
            <Email index={index} email1={email1} toggleRead={toggleRead}  toggleStar={toggleStar} toggleView={toggleView}/>

            </>
          ))}
        </ul>
      </main>
    </>);

}

export default Emails