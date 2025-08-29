
function Inbox(props) {
  return (
    <li
            className={`item ${props.currentTab === 'inbox' ? 'active' : ''}`}
            onClick={() => {props.setCurrentTab('inbox');  props.setShowEmails(true); props.setShowEmail(false)}}
          >
            <span className="label">Inbox</span>
            <span className="count">{props.unreadEmails.length}</span>
          </li>
  )
}

export default Inbox