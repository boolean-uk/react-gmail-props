import { useState } from 'react'

import View from "./view";

function Email({index, email1, toggleRead, toggleStar, toggleView}){
    
    
    const viewedEmails = emails => emails.filter(email => email.starred)

    const showView = targetEmail => {
        return 0;
    }
    showView;
    viewedEmails;

    let message = (
            <>
              <div className="select">
                <input
                  className="select-checkbox"
                  type="checkbox"
                  checked={email1.read}
                  onChange={() => toggleRead(email1)}
                />
              </div>
              <div className="star">
                <input
                  className="star-checkbox"
                  type="checkbox"
                  checked={email1.starred}
                  onChange={() => {toggleView(email1);}}
                />
              </div>
              { email1.open ? <View/> :     ( <>
              <div className="title">{email1.title}</div>
              
              <div className="sender">{email1.sender}</div>
              </>)
              
              }
              </>
    );
    console.log(email1.open)
    return (<> <li key={index} 
                  className={`email ${email1.read ? 'read' : 'unread'}`}>
                  <input
                  type="checkbox"
                  checked={email1.open}
                  onChange={() => {toggleView(email1);}}/>
        {message}
        
        </li></>);

}

export default Email;