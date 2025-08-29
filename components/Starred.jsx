
function Starred(props) {
  return (
    <li
        className={`item ${props.currentTab === 'starred' ? 'active' : ''}`}
        onClick={() => {props.setCurrentTab('starred');  props.setShowEmails(true); props.setShowEmail(false)}}
    >
        <span className="label">Starred</span>
        <span className="count">{props.starredEmails.length}</span>
    </li>
  )
}

export default Starred